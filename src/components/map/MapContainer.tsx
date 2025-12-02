import { useEffect, useRef } from 'react';
import { MapContainer as LeafletMapContainer, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import WMSTileLayer from './WMSTileLayer';
import DrawingHandler from './DrawingHandler';
import FeatureLayers from './FeatureLayers';
import CustomControls from './CustomControls';
import MapSettings from './MapSettings';
import MapFeatureList from './MapFeatureList';
import MapInstanceSetter from './MapInstanceSetter';
import { useMapStore } from '@/store/mapStore';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Center the initial view around Cologne to better match the Figma screens
const DEFAULT_CENTER: [number, number] = [50.95, 6.96];
const DEFAULT_ZOOM = 12;

interface MapContainerProps {
  isFeatureListOpen?: boolean;
  onCloseFeatureList?: () => void;
}

function MapContainer({ isFeatureListOpen, onCloseFeatureList }: MapContainerProps) {
  const mapRef = useRef<L.Map | null>(null);
  const { layerVisibility } = useMapStore();

  useEffect(() => {
    // Focus management for accessibility
    const mapElement = document.querySelector('.leaflet-container');
    if (mapElement) {
      mapElement.setAttribute('tabindex', '0');
      mapElement.setAttribute('role', 'application');
      mapElement.setAttribute('aria-label', 'Interactive map');
    }
  }, []);

  return (
    <LeafletMapContainer
      center={DEFAULT_CENTER}
      zoom={DEFAULT_ZOOM}
      style={{ height: '100%', width: '100%' }}
      zoomControl={false}
      ref={mapRef}
      className="focus:outline-none"
    >
      {/* Set map instance in store */}
      <MapInstanceSetter />

      {/* Base tile layer */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* WMS Layer */}
      {layerVisibility.wms && <WMSTileLayer />}

      {/* Feature Layers */}
      {layerVisibility.features && <FeatureLayers />}

      {/* Drawing Handler */}
      <DrawingHandler />

      {/* Custom Controls */}
      <CustomControls />

      {/* Settings Icon (Bottom Right) */}
      <MapSettings />

      {/* Feature List (inside map context for zoom functionality) */}
      {isFeatureListOpen && onCloseFeatureList && (
        <MapFeatureList onClose={onCloseFeatureList} />
      )}
    </LeafletMapContainer>
  );
}

export default MapContainer;

