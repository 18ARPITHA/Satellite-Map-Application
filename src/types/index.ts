export type DrawingMode = 'point' | 'line' | 'polygon' | null;

export interface Point {
  id: string;
  lat: number;
  lng: number;
  createdAt: number;
}

export interface Line {
  id: string;
  points: [number, number][];
  createdAt: number;
}

export interface Polygon {
  id: string;
  coordinates: [number, number][];
  createdAt: number;
}

export type Feature = Point | Line | Polygon;

export interface LayerVisibility {
  wms: boolean;
  features: boolean;
}

export interface MapState {
  drawingMode: DrawingMode;
  features: Feature[];
  layerVisibility: LayerVisibility;
  selectedFeature: string | null;
}

export interface GeocodingResult {
  display_name: string;
  lat: string;
  lon: string;
  place_id: number;
}

