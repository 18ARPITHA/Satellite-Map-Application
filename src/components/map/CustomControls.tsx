import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';

function CustomControls() {
  const map = useMap();

  useEffect(() => {
    // Custom Zoom In Control
    const zoomInControl = L.Control.extend({
      onAdd: () => {
        const container = L.DomUtil.create('div', 'leaflet-control-custom');
        const button = L.DomUtil.create('button', '', container);
        button.innerHTML = '+';
        button.setAttribute('aria-label', 'Zoom in');
        button.setAttribute('type', 'button');
        button.setAttribute('title', 'Zoom in');

        L.DomEvent.disableClickPropagation(button);
        L.DomEvent.on(button, 'click', () => {
          map.zoomIn();
        });

        return container;
      },
    });

    // Custom Zoom Out Control
    const zoomOutControl = L.Control.extend({
      onAdd: () => {
        const container = L.DomUtil.create('div', 'leaflet-control-custom');
        const button = L.DomUtil.create('button', '', container);
        button.innerHTML = '−';
        button.setAttribute('aria-label', 'Zoom out');
        button.setAttribute('type', 'button');
        button.setAttribute('title', 'Zoom out');

        L.DomEvent.disableClickPropagation(button);
        L.DomEvent.on(button, 'click', () => {
          map.zoomOut();
        });

        return container;
      },
    });

    // Custom Fullscreen Control
    const fullscreenControl = L.Control.extend({
      onAdd: () => {
        const container = L.DomUtil.create('div', 'leaflet-control-custom');
        const button = L.DomUtil.create('button', '', container);
        button.innerHTML = '⛶';
        button.setAttribute('aria-label', 'Toggle fullscreen');
        button.setAttribute('type', 'button');
        button.setAttribute('title', 'Toggle fullscreen');

        L.DomEvent.disableClickPropagation(button);
        L.DomEvent.on(button, 'click', () => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {
              // Handle fullscreen error
            });
          } else {
            document.exitFullscreen();
          }
        });

        return container;
      },
    });

    const zoomIn = new zoomInControl({ position: 'topleft' });
    const zoomOut = new zoomOutControl({ position: 'topleft' });
    const fullscreen = new fullscreenControl({ position: 'topright' });

    zoomIn.addTo(map);
    zoomOut.addTo(map);
    fullscreen.addTo(map);

    return () => {
      map.removeControl(zoomIn);
      map.removeControl(zoomOut);
      map.removeControl(fullscreen);
    };
  }, [map]);

  return null;
}

export default CustomControls;

