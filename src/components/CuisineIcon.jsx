// A small line icon for each type of food, drawn in the same style as the icons in ui.jsx.
// The map pins use these paths too.
export const PATHS = {
  'Domača': 'M4 10h16M5 10v7a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-7M2 13h3m14 0h3M7 10a5 4 0 0 1 10 0M12 4v2', // pot
  'Tradicionalna': 'M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2.5 1.5-3.5 5-3.5 9H17', // fork and knife
  'Kitajska': 'M3 11h18a9 9 0 0 1-6 8.5V21H9v-1.5A9 9 0 0 1 3 11zM10 11l6-9m-2 9 7-7', // bowl with chopsticks
  'Balkanska': 'M3 9h18a9 8 0 0 1-18 0zM8 16l-3 6m11-6 3 6M8 6V3m4 3V3m4 3V3', // grill
  'Italijanska': 'M9 2v5a3 3 0 0 0 6 0V2M12 2v9M12 19v3M5 13c3-3 11-3 14 0M4 16c4 3 12 3 16 0M7 19c3 1.5 7 1.5 10 0', // pasta on a fork
  'Azijska': 'M5 9h14l-2 12H7zM5 9l3-4h8l3 4M14 5l4-4M11 5l3-4M9 14c1.5-2 4.5 2 6 0', // noodle box
  'Orientalska': 'M3 12h18a9 9 0 0 1-18 0zM8 8c-1.5-1.5 1.5-2.5 0-5m4 5c-1.5-1.5 1.5-2.5 0-5m4 5c-1.5-1.5 1.5-2.5 0-5', // steaming bowl
  'Pica': 'M3 7c5.5-4 12.5-4 18 0l-9 15zM5 10.3c4.5-2.8 9.5-2.8 14 0M10.5 13.5h.01M13.5 16h.01', // slice
  'Burgerji': 'M4 10a8 6 0 0 1 16 0zM3 13.5h18M4 17h16v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z', // burger
  'Sendviči': 'M3 11l9-7 9 7zM3 11v8h18v-8M3 15h18', // sandwich
  'Kebab': 'M12 2v3m0 14v3M8 5h8l1.5 4.5-2 9.5h-7l-2-9.5zM7 10h10M8 14.5h8', // meat on a spit
  'Mehiška': 'M2 19a10 10 0 0 1 20 0zM5 11.5c-.5-2.5 2-4 3.5-3 1-2.5 5-3 6-.5 2.5-1 5 1 4.5 3.5', // taco
  'Indijska': 'M18 7c1 8-5 13-14 13 6-2 8-6 8-11a3 3 0 0 1 6-2zM15 6c0-2 1-3.5 3-3.5', // chilli
  'Morska hrana': 'M2 12c3-5 10-7 15-1l4-4v10l-4-4c-5 6-12 4-15-1zM7 11h.01', // fish
  'Solate': 'M3 12h18a9 9 0 0 1-18 0zM6 12c-1.5-3.5 1-6 4-5 1-4 6-4 6 0 3 0 3.5 3 2 5', // salad bowl
  'Veganska': 'M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM3 21 14 10', // leaf
  'Zajtrk': 'M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3m4-3v3', // cup
  'Hitra hrana': 'M6 10h12l-1.5 11h-9zM8 10V4m4 6V3m4 7V5', // fries
};

export default function CuisineIcon({ type }) {
  if (!PATHS[type]) return null;
  return <svg className="icon cuisine-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[type]} /></svg>;
}
