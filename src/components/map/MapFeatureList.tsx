import { useMap } from 'react-leaflet';
import { useMapStore } from '@/store/mapStore';
import { isPoint, isLine, isPolygon } from '@/utils/featureUtils';
import type { Feature } from '@/types';

interface MapFeatureListProps {
  onClose: () => void;
}

function MapFeatureList({ onClose }: MapFeatureListProps) {
  const map = useMap();
  const features = useMapStore((state) => state.features);
  const selectedFeature = useMapStore((state) => state.selectedFeature);
  const setSelectedFeature = useMapStore((state) => state.setSelectedFeature);
  const removeFeature = useMapStore((state) => state.removeFeature);

  const handleFeatureClick = (feature: Feature) => {
    setSelectedFeature(feature.id);

    // Zoom to feature
    if (isPoint(feature)) {
      map.setView([feature.lat, feature.lng], 15);
    } else if (isLine(feature) && feature.points.length > 0) {
      const bounds = feature.points.map(([lat, lng]) => [lat, lng] as [number, number]);
      map.fitBounds(bounds as [number, number][]);
    } else if (isPolygon(feature) && feature.coordinates.length > 0) {
      const bounds = feature.coordinates.map(([lat, lng]) => [lat, lng] as [number, number]);
      map.fitBounds(bounds as [number, number][]);
    }
  };

  const handleDeleteFeature = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    removeFeature(id);
  };

  const getFeatureType = (feature: Feature): string => {
    if (isPoint(feature)) return 'Point';
    if (isLine(feature)) return 'Line';
    if (isPolygon(feature)) return 'Polygon';
    return 'Unknown';
  };

  const getFeatureInfo = (feature: Feature): string => {
    if (isPoint(feature)) {
      return `${feature.lat.toFixed(6)}, ${feature.lng.toFixed(6)}`;
    }
    if (isLine(feature)) {
      return `${feature.points.length} points`;
    }
    if (isPolygon(feature)) {
      return `${feature.coordinates.length} vertices`;
    }
    return '';
  };

  return (
    <div
      className="absolute top-4 left-4 w-80 bg-white rounded-lg shadow-xl z-[1000] max-h-[calc(100vh-120px)] flex flex-col"
      role="dialog"
      aria-label="Feature list panel"
      aria-modal="true"
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">
          Features ({features.length})
        </h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
          aria-label="Close feature list"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {features.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            No features drawn yet. Use the toolbar to draw points, lines, or
            polygons.
          </div>
        ) : (
          <ul className="divide-y divide-gray-200" role="list">
            {features.map((feature) => (
              <li
                key={feature.id}
                className={`p-3 hover:bg-gray-50 cursor-pointer transition-colors ${
                  selectedFeature === feature.id ? 'bg-primary-50' : ''
                }`}
                onClick={() => handleFeatureClick(feature)}
                role="listitem"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">
                        {getFeatureType(feature)}
                      </span>
                      {selectedFeature === feature.id && (
                        <span
                          className="text-xs bg-primary-600 text-white px-2 py-0.5 rounded"
                          aria-label="Selected"
                        >
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {getFeatureInfo(feature)}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(feature.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDeleteFeature(feature.id, e)}
                    className="ml-2 text-red-600 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 rounded p-1"
                    aria-label={`Delete ${getFeatureType(feature).toLowerCase()}`}
                    title="Delete feature"
                  >
                    🗑️
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {features.length > 0 && (
        <div className="p-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Click on a feature to zoom to it. Features are saved automatically.
          </p>
        </div>
      )}
    </div>
  );
}

export default MapFeatureList;

