import { useMapStore } from '@/store/mapStore';
import { useState } from 'react';

function MapSettings() {
  const layerVisibility = useMapStore((state) => state.layerVisibility);
  const setLayerVisibility = useMapStore((state) => state.setLayerVisibility);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="absolute bottom-4 right-4 z-[1000]">
      {/* Settings Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white rounded-lg shadow-lg p-3 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
        aria-label="Map settings"
        aria-expanded={isOpen}
      >
        <span className="text-gray-700 text-xl" aria-hidden="true">
          ⚙️
        </span>
      </button>

      {/* Settings Panel */}
      {isOpen && (
        <div className="absolute bottom-14 right-0 w-64 bg-white rounded-lg shadow-xl p-4 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">Map Settings</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
              aria-label="Close settings"
            >
              ✕
            </button>
          </div>

          <div className="space-y-3">
            {/* WMS Layer Toggle */}
            <div className="flex items-center justify-between">
              <label
                htmlFor="settings-wms-toggle"
                className="text-sm text-gray-700 cursor-pointer"
              >
                WMS Satellite Layer
              </label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="settings-wms-toggle"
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
            <div className="flex items-center justify-between">
              <label
                htmlFor="settings-features-toggle"
                className="text-sm text-gray-700 cursor-pointer"
              >
                Features Layer
              </label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="settings-features-toggle"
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
        </div>
      )}
    </div>
  );
}

export default MapSettings;

