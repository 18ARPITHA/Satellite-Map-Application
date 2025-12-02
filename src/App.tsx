import { useState } from 'react';
import MapContainer from './components/map/MapContainer';
import Toolbar from './components/ui/Toolbar';
import Sidebar from './components/ui/Sidebar';
import FeatureList from './components/ui/FeatureList';
import NavRail from './components/ui/NavRail';
function App() {
  const [isFeatureListOpen, setIsFeatureListOpen] = useState(false);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      <MapContainer
        isFeatureListOpen={isFeatureListOpen}
        onCloseFeatureList={() => setIsFeatureListOpen(false)}
      />

      {/* Overlay only on the left side (nav rail + sidebar) so map controls stay clickable */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[384px] z-[1000]">
        <div className="pointer-events-auto flex h-full">
          <NavRail />
          <div className="w-[320px] max-w-full h-full">
            <Sidebar />
          </div>
        </div>
      </div>

      <Toolbar />

      {isFeatureListOpen && (
        <FeatureList onClose={() => setIsFeatureListOpen(false)} />
      )}
    </div>
  );
}

export default App;

