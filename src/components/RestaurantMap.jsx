// An OpenStreetMap map (Leaflet) with a pin for every restaurant in `restaurants`.
// `selectedId` moves the map to one restaurant and draws its pin red.
// `highlightedId` makes one pin stand out (e.g. while its card in the list is hovered).
// `onDeselect()` is called when an empty part of the map is clicked (not a pin, not a drag).
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useApp } from '../AppContext.js';
import { FRI } from '../data.js';
import { hideCrowdedLabels, pinIcon } from './mapPins.js';
import { Icon } from './ui.jsx';

const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const CLOSE_ZOOM = 15; // a selected restaurant is shown at least this close (the map starts at 16)
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>';

// The whole app shares one Leaflet map. Each <RestaurantMap> moves it into its own box,
// so going from the map to a restaurant keeps the loaded tiles and only pans the map.
const mapElement = document.createElement('div');
mapElement.style.height = '100%';
let leaflet; // the Leaflet map
let pins; // the layer with all pins

// Leaflet is created the first time the map is on the page, because it needs to know its size.
function createLeaflet(center, zoom) {
  leaflet = L.map(mapElement, { zoomSnap: 0.25 }).setView(center, zoom);
  L.tileLayer(TILES, { maxZoom: 19, attribution: ATTRIBUTION }).addTo(leaflet);
  pins = L.layerGroup().addTo(leaflet);
}

export default function RestaurantMap({ restaurants, selectedId, highlightedId, onDeselect, onLocate }) {
  const { saved, navigate, showToast } = useApp();
  const box = useRef(null);
  const markers = useRef({}); // restaurant id -> Leaflet marker
  const selected = restaurants.find(r => r.id === selectedId);

  // Leaflet event handlers read these, so they always call the latest functions.
  const handlers = useRef();
  handlers.current = { navigate, onDeselect };

  // Put the shared map into this component's box while it is on the page.
  useEffect(() => {
    const element = box.current;
    element.append(mapElement);
    if (leaflet) leaflet.invalidateSize();
    else createLeaflet(selected ? selected.coords : FRI, selected ? 17 : 16);

    // Leaflet needs to be told when its box changes size.
    const resize = new ResizeObserver(() => leaflet.invalidateSize());
    resize.observe(element);

    const click = () => handlers.current.onDeselect?.();
    leaflet.on('click', click);

    const zoomed = () => hideCrowdedLabels(leaflet, Object.values(markers.current));
    leaflet.on('zoomend', zoomed);

    return () => {
      resize.disconnect();
      leaflet.off('click', click);
      leaflet.off('zoomend', zoomed);
      if (element.contains(mapElement)) mapElement.remove();
    };
  }, []);

  // When a restaurant is selected: if the map is zoomed far out, zoom in on it a bit;
  // if it is off-screen, glide to it; otherwise leave the map alone.
  useEffect(() => {
    if (!selected) return;
    if (leaflet.getZoom() < CLOSE_ZOOM) leaflet.setView(selected.coords, CLOSE_ZOOM);
    else if (!leaflet.getBounds().contains(selected.coords)) leaflet.panTo(selected.coords);
  }, [selectedId]);

  // Redraw the pins when the restaurants, the selection or the favourites change.
  const pinsKey = `${restaurants.map(r => r.id)}|${selectedId}|${saved}`;
  useEffect(() => {
    pins.clearLayers();
    markers.current = {};
    for (const r of restaurants) {
      const isSelected = r.id === selectedId;
      const marker = L.marker(r.coords, { icon: pinIcon(r, isSelected, saved.includes(r.id)), title: r.name, alt: r.name })
        .on('click', () => handlers.current.navigate('detail', r.id))
        .addTo(pins);
      // While a restaurant is selected, only its name is shown.
      if (!selectedId || isSelected) {
        marker.bindTooltip(r.name, {
          permanent: true,
          direction: 'right',
          offset: [15, -31],
          className: isSelected ? 'restaurant-label is-selected' : 'restaurant-label',
        });
      }
      markers.current[r.id] = marker;
    }
    L.circleMarker(FRI, { radius: 5, color: 'white', weight: 3, fillColor: '#394343', fillOpacity: 1 })
      .bindTooltip('FRI', { permanent: true, direction: 'right', className: 'restaurant-label fri-label' })
      .addTo(pins);
    hideCrowdedLabels(leaflet, Object.values(markers.current));
  }, [pinsKey]);

  // Highlight a pin by adding a CSS class, without redrawing the pins.
  useEffect(() => {
    for (const [id, marker] of Object.entries(markers.current)) {
      const on = id === highlightedId;
      marker.getElement()?.classList.toggle('is-highlighted', on);
      marker.getTooltip()?.getElement()?.classList.toggle('is-highlighted', on);
      marker.setZIndexOffset(on ? 1000 : 0);
    }
  }, [highlightedId, pinsKey]);

  function locate() {
    leaflet.setView(FRI, 16);
    showToast('Prikazana je okolica FRI.');
    onLocate?.();
  }

  return (
    <>
      <div className="live-map" ref={box} />
      <button className="icon-btn locate" aria-label="Prikaži okolico FRI" onClick={locate}><Icon name="locate" /></button>
    </>
  );
}
