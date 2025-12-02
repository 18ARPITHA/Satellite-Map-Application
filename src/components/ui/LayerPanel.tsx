import { useMapStore } from '@/store/mapStore';

interface LayerPanelProps {
  onClose: () => void;
}

function LayerPanel({ onClose }: LayerPanelProps) {
  const layerVisibility = useMapStore((state) => state.layerVisibility);
  const setLayerVisibility = useMapStore((state) => state.setLayerVisibility);

  return (
    <div
      className="absolute top-4 right-4 w-80 bg-white rounded-lg shadow-xl z-[1000] p-4"
      role="dialog"
      aria-label="Layer management panel"
      aria-modal="true"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Layer Management</h2>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
          aria-label="Close layer panel"
        >
          ✕
        </button>
      </div>

      <div className="space-y-4">
        {/* WMS Layer Toggle */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div>
            <label
              htmlFor="wms-toggle"
              className="text-sm font-medium text-gray-900 cursor-pointer"
            >
              WMS Satellite Layer
            </label>
            <p className="text-xs text-gray-500 mt-1">
              North Rhine-Westphalia DOP
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="wms-toggle"
              checked={layerVisibility.wms}
              onChange={(e) =>
                setLayerVisibility({ wms: e.target.checked })
              }
              className="sr-only peer"
              aria-label="Toggle WMS satellite layer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>

        {/* Features Layer Toggle */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div>
            <label
              htmlFor="features-toggle"
              className="text-sm font-medium text-gray-900 cursor-pointer"
            >
              Features Layer
            </label>
            <p className="text-xs text-gray-500 mt-1">
              Points, lines, and polygons
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              id="features-toggle"
              checked={layerVisibility.features}
              onChange={(e) =>
                setLayerVisibility({ features: e.target.checked })
              }
              className="sr-only peer"
              aria-label="Toggle features layer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Toggle layer visibility to customize your map view.
        </p>
      </div>
    </div>
  );
}

export default LayerPanel;

