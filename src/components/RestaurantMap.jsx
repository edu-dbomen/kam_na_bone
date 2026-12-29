// An OpenStreetMap map (Leaflet) with a pin for every restaurant in `restaurants`.
// `selectedId` moves the map to one restaurant and draws its pin red.
// `highlightedId` makes one pin stand out (e.g. while its card in the list is hovered).
// `onDeselect()` is called when an empty part of the map is clicked (not a pin, not a drag).
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useApp } from '../AppContext.js';
import { FRI } from '../data.js';
import { PATHS } from './CuisineIcon.jsx';
import { STAR, Icon } from './ui.jsx';

const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const CLOSE_ZOOM = 15; // a selected restaurant is shown at least this close (the map starts at 16)
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>';

// The whole app shares one Leaflet map. Each <RestaurantMap> moves it into its own box,
// so going from the map to a restaurant keeps the loaded tiles and only pans the map.
let shared = null;

function sharedMap() {
  if (!shared) {
    const element = document.createElement('div');
    element.style.height = '100%';
    shared = { element, leaflet: null, pins: null };
  }
  return shared;
}

// Leaflet is created the first time the map is on the page, because it needs to know its size.
function createLeaflet(map, center, zoom) {
  map.leaflet = L.map(map.element, { zoomSnap: 0.25 }).setView(center, zoom);
  L.tileLayer(TILES, { maxZoom: 19, attribution: ATTRIBUTION }).addTo(map.leaflet);
  map.pins = L.layerGroup().addTo(map.leaflet);
}

// The pin shows the type of food. Favourites also get a star in the corner.
function pinIcon(restaurant, selected, saved) {
  const color = selected ? '#c72c47' : '#1f7fb0';
  const star = saved
    ? `<circle cx="22.5" cy="4.5" r="7" fill="white" stroke="#0b3578" stroke-width="1.2"/>
       <path fill="#0b3578" transform="translate(16.5 -1.5) scale(.5)" d="${STAR}"/>`
    : '';
  return L.divIcon({
    className: selected ? 'restaurant-marker is-selected' : 'restaurant-marker',
    iconSize: [32, 47],
    iconAnchor: [16, 47], // the pin's tip
    html: `<svg viewBox="0 0 26 38" overflow="visible" aria-hidden="true">
      <path fill="${color}" d="M13 0C5.8 0 0 5.8 0 13c0 9 13 25 13 25s13-16 13-25C26 5.8 20.2 0 13 0Z"/>
      <path transform="translate(5.2 4.7) scale(.65)" fill="none" stroke="white" stroke-width="2.1"
        stroke-linecap="round" stroke-linejoin="round" d="${PATHS[restaurant.cuisine]}"/>${star}</svg>`,
  });
}

// Hides name labels that would cover a pin or another label. Earlier markers in the list win.
// Positions are calculated from the coordinates, so this also works while Leaflet animates.
function hideCrowdedLabels(leaflet, markers) {
  const boxes = markers.map(marker => {
    const { x, y } = leaflet.latLngToLayerPoint(marker.getLatLng());
    const label = marker.getTooltip()?.getElement();
    return { x, y, label, pin: { left: x - 16, right: x + 16, top: y - 47, bottom: y } };
  });
  const overlap = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  const shown = [];
  for (const box of boxes) {
    if (!box.label) continue;
    const left = box.x + 17;
    const middle = box.y - 31;
    const area = {
      left, right: left + box.label.offsetWidth,
      top: middle - box.label.offsetHeight / 2, bottom: middle + box.label.offsetHeight / 2,
    };
    const crowded = shown.some(other => overlap(area, other))
      || boxes.some(other => other !== box && overlap(area, other.pin));
    box.label.classList.toggle('is-crowded', crowded);
    if (!crowded) shown.push(area);
  }
}

export default function RestaurantMap({ restaurants, selectedId, highlightedId, onDeselect, onLocate }) {
  const { saved, navigate, showToast } = useApp();
  const box = useRef(null);
  const markers = useRef({}); // restaurant id -> Leaflet marker
  const map = sharedMap();
  const selected = restaurants.find(r => r.id === selectedId);

  // Leaflet event handlers read these, so they always call the latest functions.
  const handlers = useRef();
  handlers.current = { navigate, onDeselect };

  // Put the shared map into this component's box while it is on the page.
  useEffect(() => {
    const element = box.current;
    element.append(map.element);
    if (map.leaflet) map.leaflet.invalidateSize();
    else createLeaflet(map, selected ? selected.coords : FRI, selected ? 17 : 16);

    // Leaflet needs to be told when its box changes size.
    const resize = new ResizeObserver(() => map.leaflet.invalidateSize());
    resize.observe(element);

    const click = () => handlers.current.onDeselect?.();
    map.leaflet.on('click', click);

    const zoomed = () => hideCrowdedLabels(map.leaflet, Object.values(markers.current));
    map.leaflet.on('zoomend', zoomed);

    return () => {
      resize.disconnect();
      map.leaflet.off('click', click);
      map.leaflet.off('zoomend', zoomed);
      if (element.contains(map.element)) map.element.remove();
    };
  }, []);

  // When a restaurant is selected: if the map is zoomed far out, zoom in on it a bit;
  // if it is off-screen, glide to it; otherwise leave the map alone.
  useEffect(() => {
    if (!selected) return;
    const leaflet = map.leaflet;
    if (leaflet.getZoom() < CLOSE_ZOOM) leaflet.setView(selected.coords, CLOSE_ZOOM);
    else if (!leaflet.getBounds().contains(selected.coords)) leaflet.panTo(selected.coords);
  }, [selectedId]);

  // Redraw the pins when the restaurants, the selection or the favourites change.
  const pinsKey = `${restaurants.map(r => r.id)}|${selectedId}|${saved}`;
  useEffect(() => {
    map.pins.clearLayers();
    markers.current = {};
    for (const r of restaurants) {
      const isSelected = r.id === selectedId;
      const marker = L.marker(r.coords, { icon: pinIcon(r, isSelected, saved.includes(r.id)), title: r.name, alt: r.name })
        .on('click', () => handlers.current.navigate('detail', r.id))
        .addTo(map.pins);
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
      .addTo(map.pins);
    hideCrowdedLabels(map.leaflet, Object.values(markers.current));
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
    map.leaflet.setView(FRI, 16);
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
