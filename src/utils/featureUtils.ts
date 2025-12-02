import type { Feature, Point, Line, Polygon } from '@/types';

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function createPoint(lat: number, lng: number): Point {
  return {
    id: generateId(),
    lat,
    lng,
    createdAt: Date.now(),
  };
}

export function createLine(points: [number, number][]): Line {
  return {
    id: generateId(),
    points,
    createdAt: Date.now(),
  };
}

export function createPolygon(coordinates: [number, number][]): Polygon {
  return {
    id: generateId(),
    coordinates,
    createdAt: Date.now(),
  };
}

export function isPoint(feature: Feature): feature is Point {
  return 'lat' in feature && 'lng' in feature;
}

export function isLine(feature: Feature): feature is Line {
  return 'points' in feature && Array.isArray(feature.points);
}

export function isPolygon(feature: Feature): feature is Polygon {
  return 'coordinates' in feature && Array.isArray(feature.coordinates);
}

