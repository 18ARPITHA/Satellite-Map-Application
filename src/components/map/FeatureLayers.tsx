import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import { useMapStore } from '@/store/mapStore';
import { isPoint, isLine, isPolygon } from '@/utils/featureUtils';

function FeatureLayers() {
  const map = useMap();
  const features = useMapStore((state) => state.features);
  const selectedFeature = useMapStore((state) => state.selectedFeature);
  const setSelectedFeature = useMapStore((state) => state.setSelectedFeature);
  const layersRef = useRef<Map<string, L.Layer>>(new Map());

  useEffect(() => {
    // Remove old layers
    layersRef.current.forEach((layer) => {
      map.removeLayer(layer);
    });
    layersRef.current.clear();

    // Add new layers
    features.forEach((feature) => {
      let layer: L.Layer;

      if (isPoint(feature)) {
        // Small sand-colored dot for AOI points
        layer = L.marker([feature.lat, feature.lng], {
          icon: L.divIcon({
            className: 'custom-point-marker',
            html: `<div class="w-3 h-3 bg-[#d98a55] rounded-full border-2 border-white shadow-md ${
              selectedFeature === feature.id ? 'ring-2 ring-[#c8703e]' : ''
            }"></div>`,
            iconSize: [12, 12],
          }),
        });

        layer.on('click', () => {
          setSelectedFeature(feature.id);
        });
      } else if (isLine(feature)) {
        // Dashed orange outline for AOI paths
        layer = L.polyline(feature.points, {
          color: '#d98a55', // sand-500
          weight: selectedFeature === feature.id ? 4 : 3,
          opacity: 0.9,
          dashArray: '6 4',
        });

        layer.on('click', () => {
          setSelectedFeature(feature.id);
        });
      } else if (isPolygon(feature)) {
        // Dashed orange outline for AOI polygons, no fill to match Figma
        layer = L.polygon(feature.coordinates, {
          color: '#d98a55', // sand-500
          weight: selectedFeature === feature.id ? 4 : 3,
          opacity: 0.9,
          fillOpacity: 0,
          dashArray: '6 4',
        });

        layer.on('click', () => {
          setSelectedFeature(feature.id);
        });
      } else {
        return;
      }

      layer.addTo(map);
      layersRef.current.set(feature.id, layer);
    });

    return () => {
      layersRef.current.forEach((layer) => {
        map.removeLayer(layer);
      });
      layersRef.current.clear();
    };
  }, [map, features, selectedFeature, setSelectedFeature]);

  return null;
}

export default FeatureLayers;

