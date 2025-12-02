import { useMapStore } from '@/store/mapStore';
import type { DrawingMode } from '@/types';

const DRAWING_MODES: { mode: DrawingMode; label: string; icon: string }[] = [
  { mode: 'point', label: 'Point', icon: '📍' },
  { mode: 'line', label: 'Line', icon: '📏' },
  { mode: 'polygon', label: 'Polygon', icon: '⬟' },
];

function Toolbar() {
  const drawingMode = useMapStore((state) => state.drawingMode);
  const setDrawingMode = useMapStore((state) => state.setDrawingMode);
  const clearFeatures = useMapStore((state) => state.clearFeatures);
  const features = useMapStore((state) => state.features);

  const handleModeClick = (mode: DrawingMode) => {
    if (drawingMode === mode) {
      setDrawingMode(null);
    } else {
      setDrawingMode(mode);
    }
  };

  return (
    <div
      className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-[1000] bg-white rounded-lg shadow-lg p-2 flex items-center gap-2"
      role="toolbar"
      aria-label="Drawing tools"
    >
      {DRAWING_MODES.map(({ mode, label, icon }) => (
        <button
          key={mode}
          onClick={() => handleModeClick(mode)}
          className={`px-4 py-2 rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
            drawingMode === mode
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          aria-label={`${label} drawing tool`}
          aria-pressed={drawingMode === mode}
          title={`Draw ${label.toLowerCase()} (Click to activate, Escape to cancel)`}
        >
          <span className="text-lg mr-2" aria-hidden="true">
            {icon}
          </span>
          <span className="font-medium">{label}</span>
        </button>
      ))}
      {features.length > 0 && (
        <button
          onClick={clearFeatures}
          className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ml-2"
          aria-label="Clear all features"
          title="Clear all drawn features"
        >
          Clear All
        </button>
      )}
    </div>
  );
}

export default Toolbar;

