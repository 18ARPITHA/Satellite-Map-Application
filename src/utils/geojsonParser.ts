import type { Feature } from '@/types';
import { createPoint, createLine, createPolygon } from './featureUtils';

interface GeoJSONFeature {
  type: string;
  geometry: {
    type: string;
    coordinates: number[] | number[][] | number[][][];
  };
  properties?: Record<string, unknown>;
}

interface GeoJSON {
  type: string;
  features: GeoJSONFeature[];
}

export function parseGeoJSON(fileContent: string): Feature[] {
  try {
    const geojson: GeoJSON = JSON.parse(fileContent);

    if (geojson.type !== 'FeatureCollection' || !Array.isArray(geojson.features)) {
      throw new Error('Invalid GeoJSON format. Expected FeatureCollection.');
    }

    const features: Feature[] = [];

    geojson.features.forEach((feature) => {
      const { geometry } = feature;

      if (geometry.type === 'Point' && Array.isArray(geometry.coordinates)) {
        const coords = geometry.coordinates as number[];
        if (coords.length >= 2) {
          const point = createPoint(coords[1], coords[0]); // GeoJSON is [lng, lat]
          features.push(point);
        }
      } else if (geometry.type === 'LineString' && Array.isArray(geometry.coordinates)) {
        const coords = geometry.coordinates as number[][];
        if (coords.length >= 2) {
          const linePoints = coords.map((coord) => [coord[1], coord[0]] as [number, number]); // Convert [lng, lat] to [lat, lng]
          const line = createLine(linePoints);
          features.push(line);
        }
      } else if (
        (geometry.type === 'Polygon' || geometry.type === 'MultiPolygon') &&
        Array.isArray(geometry.coordinates)
      ) {
        let polygonCoords: number[][];

        if (geometry.type === 'Polygon') {
          // Polygon coordinates are nested: [[[lng, lat], ...]]
          const coords = geometry.coordinates as number[][][];
          if (coords.length > 0 && coords[0].length >= 3) {
            // Use the outer ring (first array)
            polygonCoords = coords[0].map((coord) => [coord[1], coord[0]]); // Convert [lng, lat] to [lat, lng]
            // Close the polygon if not already closed
            if (
              polygonCoords[0][0] !== polygonCoords[polygonCoords.length - 1][0] ||
              polygonCoords[0][1] !== polygonCoords[polygonCoords.length - 1][1]
            ) {
              polygonCoords.push([polygonCoords[0][0], polygonCoords[0][1]]);
            }
            const polygon = createPolygon(polygonCoords as [number, number][]);
            features.push(polygon);
          }
        } else {
          // MultiPolygon: multiple polygons
          const coords = geometry.coordinates as unknown as number[][][][];
          coords.forEach((polygon) => {
            if (polygon.length > 0 && polygon[0].length >= 3) {
              polygonCoords = polygon[0].map((coord) => [coord[1], coord[0]]);
              if (
                polygonCoords[0][0] !== polygonCoords[polygonCoords.length - 1][0] ||
                polygonCoords[0][1] !== polygonCoords[polygonCoords.length - 1][1]
              ) {
                polygonCoords.push([polygonCoords[0][0], polygonCoords[0][1]]);
              }
              const poly = createPolygon(polygonCoords as [number, number][]);
              features.push(poly);
            }
          });
        }
      }
    });

    return features;
  } catch (error) {
    console.error('Error parsing GeoJSON:', error);
    throw new Error(`Failed to parse GeoJSON: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === 'string') {
        resolve(e.target.result);
      } else {
        reject(new Error('Failed to read file as text'));
      }
    };
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsText(file);
  });
}

