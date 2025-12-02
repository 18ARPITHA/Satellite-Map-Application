import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import L from 'leaflet';
import type {
  MapState,
  DrawingMode,
  Feature,
  LayerVisibility,
} from '@/types';

interface MapStore extends MapState {
  mapInstance: L.Map | null;
  setMapInstance: (map: L.Map | null) => void;
  setDrawingMode: (mode: DrawingMode) => void;
  addFeature: (feature: Feature) => void;
  removeFeature: (id: string) => void;
  clearFeatures: () => void;
  setLayerVisibility: (visibility: Partial<LayerVisibility>) => void;
  setSelectedFeature: (id: string | null) => void;
  loadFeatures: (features: Feature[]) => void;
  navigateToLocation: (lat: number, lng: number, zoom?: number) => void;
  resetAll: () => void;
}

const STORAGE_KEY = 'flowbit-map-features';

export const useMapStore = create<MapStore>()(
  persist(
    (set, get) => ({
      drawingMode: null,
      features: [],
      layerVisibility: {
        wms: true,
        features: true,
      },
      selectedFeature: null,
      mapInstance: null,

      setMapInstance: (map) => set({ mapInstance: map }),

      navigateToLocation: (lat, lng, zoom = 13) => {
        const map = get().mapInstance;
        if (map) {
          map.setView([lat, lng], zoom);
        }
      },

      setDrawingMode: (mode) => set({ drawingMode: mode }),

      addFeature: (feature) =>
        set((state) => ({
          features: [...state.features, feature],
        })),

      removeFeature: (id) =>
        set((state) => ({
          features: state.features.filter((f) => f.id !== id),
          selectedFeature:
            state.selectedFeature === id ? null : state.selectedFeature,
        })),

      clearFeatures: () =>
        set({
          features: [],
          selectedFeature: null,
        }),

      setLayerVisibility: (visibility) =>
        set((state) => ({
          layerVisibility: { ...state.layerVisibility, ...visibility },
        })),

      setSelectedFeature: (id) => set({ selectedFeature: id }),

      loadFeatures: (features) => set({ features }),

      resetAll: () => {
        const map = get().mapInstance;
        // Reset store state
        set({
          drawingMode: null,
          features: [],
          layerVisibility: { wms: true, features: true },
          selectedFeature: null,
        });
        // Reset map view back to default Cologne view (same as MapContainer)
        if (map) {
          map.setView([50.95, 6.96], 12);
        }
      },
    }),
    {
      name: STORAGE_KEY,
      partialize: (state) => ({ features: state.features }),
    }
  )
);

