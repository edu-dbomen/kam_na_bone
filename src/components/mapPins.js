// How the pins on the map look, and which of their name labels are shown.
import L from 'leaflet';
import { PATHS } from './CuisineIcon.jsx';
import { STAR } from './ui.jsx';

// The pin shows the type of food. Favourites also get a star in the corner.
export function pinIcon(restaurant, selected, saved) {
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
export function hideCrowdedLabels(leaflet, markers) {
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
