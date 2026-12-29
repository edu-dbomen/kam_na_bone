import { restaurants } from './data.js';

export const MAX_PRICE = 3.81;
export const NO_FILTERS = { cuisines: [], distance: 5000, price: MAX_PRICE, rating: 0, open: false, benefits: false, diets: [] };

// ---- Formatting ----

export const euro = value => value.toFixed(2).replace('.', ',') + ' €';
export const meters = value => (value < 1000 ? `${value} m` : `${(value / 1000).toLocaleString('sl-SI')} km`);
// Every place is in Ljubljana, so we show only the street or district.
export const street = r => r.address.replace(/, Ljubljana$/, '');
export const classes = (...names) => names.filter(Boolean).join(' ');

// Slovenian nouns have four forms: for 1, 2, 3–4 and 5+ (e.g. lokal, lokala, lokali, lokalov).
export function plural(n, [one, two, few, many]) {
  const k = n % 100;
  const word = k === 1 ? one : k === 2 ? two : k === 3 || k === 4 ? few : many;
  return `${n} ${word}`;
}

export const homeHeading = query => (query.trim() ? 'Rezultati iskanja' : 'Danes - Pon 7. 12.');

// ---- Searching and filtering ----

// Without accents and capitals, and with "pizza" and "pica" as the same word.
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replaceAll('pizz', 'pic');

// Long words lose their last two letters, so "piščanec" also finds "piščančji" and "s piščancem".
const queryWords = query => normalize(query).split(/[\s,]+/).filter(Boolean)
  .map(word => (word.length >= 6 ? word.slice(0, -2) : word));

const placeText = r => normalize([r.name, r.cuisine, ...r.tags, r.address].join(' '));
const dishText = d => normalize([d.name, d.sides, d.vegi ? 'vegi' : ''].join(' '));

// Every word must match the place itself or, together with the place, one single dish.
export function matchesQuery(r, query) {
  const place = placeText(r);
  return queryWords(query).every(word => place.includes(word)) || matchingDishes(r, query).length > 0;
}

// The dishes that the search found. Words about the place are allowed too, e.g. "falafel vič".
export function matchingDishes(r, query) {
  const words = queryWords(query);
  const place = placeText(r);
  return r.dishes.filter(d => {
    const text = dishText(d);
    return words.some(word => text.includes(word))
      && words.every(word => text.includes(word) || place.includes(word));
  });
}

// `filters` is null when nothing is filtered.
export function passesFilters(r, filters) {
  if (!filters) return true;
  const f = filters;
  return (f.cuisines.length === 0 || f.cuisines.some(c => r.tags.includes(c)))
    && r.distance <= f.distance
    && r.price <= f.price
    && r.rating >= f.rating
    && (!f.open || r.open)
    && (!f.benefits || r.benefits)
    && f.diets.every(d => r.diets.includes(d));
}

// How many filter choices differ from NO_FILTERS (shown as the badge on the Filtri button).
export function activeFilterCount(f) {
  if (!f) return 0;
  return f.cuisines.length + f.diets.length
    + (f.distance < NO_FILTERS.distance) + (f.price < MAX_PRICE) + (f.rating > 0) + f.open + f.benefits;
}

// Store "no filters" as null so `filters ? ... : ...` checks stay simple.
export const nullIfEmpty = f => (activeFilterCount(f) ? f : null);

export const findRestaurants = (query, filters) =>
  restaurants.filter(r => matchesQuery(r, query) && passesFilters(r, filters));

// The list on the map screen. By default favourites come first, then the closest.
export function sortRestaurants(list, sort, saved) {
  const compare = {
    price: (a, b) => a.price - b.price,
    distance: (a, b) => a.distance - b.distance,
    rating: (a, b) => b.rating - a.rating || a.distance - b.distance,
    '': (a, b) => saved.includes(b.id) - saved.includes(a.id) || a.distance - b.distance,
  }[sort];
  return [...list].sort(compare);
}

export const toggleItem = (list, item) => (list.includes(item) ? list.filter(x => x !== item) : [...list, item]);
