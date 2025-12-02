import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import { useMapStore } from '@/store/mapStore';

const WMS_URL = 'https://www.wms.nrw.de/geobasis/wms_nw_dop';
const WMS_LAYER = 'nw_dop';

function WMSTileLayer() {
  const map = useMap();
  const layerVisibility = useMapStore((state) => state.layerVisibility);
  const wmsLayerRef = useRef<L.TileLayer.WMS | null>(null);

  useEffect(() => {
    // Create layer if it doesn't exist
    if (!wmsLayerRef.current) {
      wmsLayerRef.current = L.tileLayer.wms(WMS_URL, {
        layers: WMS_LAYER,
        format: 'image/png',
        transparent: true,
        attribution:
          '&copy; <a href="https://www.wms.nrw.de/">Geobasis NRW</a>',
        opacity: 0.8,
      });
    }

    // Add or remove layer based on visibility
    if (layerVisibility.wms) {
      if (!map.hasLayer(wmsLayerRef.current)) {
        wmsLayerRef.current.addTo(map);
      }
    } else {
      if (map.hasLayer(wmsLayerRef.current)) {
        map.removeLayer(wmsLayerRef.current);
      }
    }

    return () => {
      // Cleanup on unmount
      if (wmsLayerRef.current && map.hasLayer(wmsLayerRef.current)) {
        map.removeLayer(wmsLayerRef.current);
      }
    };
  }, [map, layerVisibility.wms]);

  return null;
}

export default WMSTileLayer;

