import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import { useMapStore } from '@/store/mapStore';

function MapInstanceSetter() {
  const map = useMap();
  const setMapInstance = useMapStore((state) => state.setMapInstance);

  useEffect(() => {
    setMapInstance(map);
    return () => {
      setMapInstance(null);
    };
  }, [map, setMapInstance]);

  return null;
}

export default MapInstanceSetter;

