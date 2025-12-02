import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import { useMapStore } from '@/store/mapStore';
import { createPoint, createLine, createPolygon } from '@/utils/featureUtils';
import { debounce } from '@/utils/geocoding';

function DrawingHandler() {
  const map = useMap();
  const drawingMode = useMapStore((state) => state.drawingMode);
  const addFeature = useMapStore((state) => state.addFeature);
  const setDrawingMode = useMapStore((state) => state.setDrawingMode);
  const drawingRef = useRef<{
    marker?: L.Marker;
    polyline?: L.Polyline;
    polygon?: L.Polygon;
    points: L.LatLng[];
  } | null>(null);

  useEffect(() => {
    if (!drawingMode) {
      // Clean up any active drawing
      if (drawingRef.current) {
        if (drawingRef.current.marker) {
          map.removeLayer(drawingRef.current.marker);
        }
        if (drawingRef.current.polyline) {
          map.removeLayer(drawingRef.current.polyline);
        }
        if (drawingRef.current.polygon) {
          map.removeLayer(drawingRef.current.polygon);
        }
        drawingRef.current = null;
      }
      return;
    }

    const handleMapClick = (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;

      if (drawingMode === 'point') {
        // Create point immediately
        const point = createPoint(lat, lng);
        addFeature(point);
        setDrawingMode(null);

        // Visual feedback
        const marker = L.marker([lat, lng], {
          icon: L.divIcon({
            className: 'custom-point-marker',
            html: '<div class="w-4 h-4 bg-primary-600 rounded-full border-2 border-white shadow-lg"></div>',
            iconSize: [16, 16],
          }),
        });
        marker.addTo(map);
        setTimeout(() => map.removeLayer(marker), 2000);
      } else if (drawingMode === 'line') {
        if (!drawingRef.current) {
          drawingRef.current = {
            points: [],
          };
        }

        drawingRef.current.points.push(e.latlng);

        // Update or create polyline
        if (drawingRef.current.polyline) {
          map.removeLayer(drawingRef.current.polyline);
        }

        if (drawingRef.current.points.length >= 2) {
          drawingRef.current.polyline = L.polyline(
            drawingRef.current.points.map((p) => [p.lat, p.lng]),
            {
              color: '#0ea5e9',
              weight: 3,
              opacity: 0.8,
            }
          );
          drawingRef.current.polyline.addTo(map);
        }
      } else if (drawingMode === 'polygon') {
        if (!drawingRef.current) {
          drawingRef.current = {
            points: [],
          };
        }

        drawingRef.current.points.push(e.latlng);

        // Update or create polygon
        if (drawingRef.current.polygon) {
          map.removeLayer(drawingRef.current.polygon);
        }

        const currentPoints = drawingRef.current.points;
        if (currentPoints.length >= 3) {
          const coords = [
            ...currentPoints.map((p) => [p.lat, p.lng]),
            [currentPoints[0].lat, currentPoints[0].lng],
          ] as [number, number][];

          drawingRef.current.polygon = L.polygon(coords, {
            color: '#0ea5e9',
            fillColor: '#0ea5e9',
            fillOpacity: 0.3,
            weight: 2,
          });
          drawingRef.current.polygon.addTo(map);
        }
      }
    };

    const handleMapDoubleClick = () => {
      const current = drawingRef.current;
      if (drawingMode === 'line' && current && current.points.length >= 2) {
        const line = createLine(current.points.map((p) => [p.lat, p.lng]));
        addFeature(line);
        setDrawingMode(null);
        if (current.polyline) {
          map.removeLayer(current.polyline);
        }
        drawingRef.current = null;
      } else if (
        drawingMode === 'polygon' &&
        current &&
        current.points.length >= 3
      ) {
        const coordinates = current.points.map((p) => [
          p.lat,
          p.lng,
        ]) as [number, number][];
        // Close the polygon
        coordinates.push(coordinates[0]);
        const polygon = createPolygon(coordinates);
        addFeature(polygon);
        setDrawingMode(null);
        if (current.polygon) {
          map.removeLayer(current.polygon);
        }
        drawingRef.current = null;
      }
    };

    const debouncedClickHandler = debounce(handleMapClick, 50);
    map.on('click', debouncedClickHandler);
    map.on('dblclick', handleMapDoubleClick);

    // Keyboard shortcuts
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawingMode(null);
        if (drawingRef.current) {
          if (drawingRef.current.polyline) {
            map.removeLayer(drawingRef.current.polyline);
          }
          if (drawingRef.current.polygon) {
            map.removeLayer(drawingRef.current.polygon);
          }
          drawingRef.current = null;
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      map.off('click', debouncedClickHandler);
      map.off('dblclick', handleMapDoubleClick);
      window.removeEventListener('keydown', handleKeyPress);

      if (drawingRef.current) {
        if (drawingRef.current.polyline) {
          map.removeLayer(drawingRef.current.polyline);
        }
        if (drawingRef.current.polygon) {
          map.removeLayer(drawingRef.current.polygon);
        }
      }
    };
  }, [map, drawingMode, addFeature, setDrawingMode]);

  return null;
}

export default DrawingHandler;

