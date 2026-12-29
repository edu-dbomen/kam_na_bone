// Sample content for the prototype. "Today" is Monday 7. 12., as in the Figma designs.

export const FRI = [46.0502, 14.469];

const dish = (name, sides, vegi = false) => ({ name, sides, vegi });

export const restaurants = [
  {
    id: 'menza', name: 'Menza Rožna', cuisine: 'Domača', tags: ['Domača', 'Tradicionalna'],
    price: 1.5, distance: 450, rating: 4.3, reviewCount: 128, open: true, closes: '16:00', benefits: true,
    diets: ['Vegetarijansko', 'Brez glutena'], address: 'Svetčeva ulica 9, Ljubljana', coords: [46.052, 14.471],
    dishes: [dish('Goveji golaž, polenta', 'juha, solata, jabolko'), dish('Zelenjavna rižota', 'bučna juha, solata, jogurt', true), dish('Pečen piščanec, krompir', 'juha, zelje, sadje')],
  },
  {
    id: 'bistro', name: 'Bistro Večna pot', cuisine: 'Domača', tags: ['Domača', 'Tradicionalna', 'Zajtrk'],
    price: 0.87, distance: 200, rating: 4.5, reviewCount: 64, open: true, closes: '15:00', benefits: true,
    diets: ['Vegetarijansko', 'Brez laktoze'], address: 'Večna pot, Ljubljana', coords: [46.0513, 14.4675],
    dishes: [dish('Piščančji zrezek, riž', 'juha, solata, sadje'), dish('Testenine z zelenjavo', 'juha, solata', true)],
  },
  {
    id: 'wok', name: 'Wok Center Rožna', cuisine: 'Kitajska', tags: ['Kitajska', 'Orientalska'],
    price: 1.8, distance: 650, rating: 4.1, reviewCount: 87, open: true, closes: '21:00', benefits: true,
    diets: ['Vegetarijansko', 'Vegansko', 'Brez glutena', 'Brez laktoze'], address: 'Rožna dolina, Ljubljana', coords: [46.0488, 14.4702],
    dishes: [dish('Piščanec z zelenjavo, riž', 'kislo-pekoča juha, solata'), dish('Zelenjavni wok s tofujem', 'riž, sadje', true)],
  },
  {
    id: 'falafel', name: 'Falafel Kotiček', cuisine: 'Orientalska', tags: ['Orientalska', 'Veganska', 'Kebab'],
    price: 1.2, distance: 1200, rating: 4.6, reviewCount: 93, open: true, closes: '20:00', benefits: true,
    diets: ['Vegetarijansko', 'Vegansko', 'Brez laktoze', 'Halal'], address: 'Cesta na Brdo, Ljubljana', coords: [46.0486, 14.4658],
    dishes: [dish('Falafel krožnik, humus', 'solata, pita, sadje', true), dish('Pita s halloumijem', 'solata, sadje', true)],
  },
  {
    id: 'solatni', name: 'Solatni bar Center', cuisine: 'Solate', tags: ['Veganska', 'Zajtrk'],
    price: 3.2, distance: 1800, rating: 4.2, reviewCount: 42, open: false, closes: '18:00', benefits: false,
    diets: ['Vegetarijansko', 'Vegansko', 'Brez glutena'], address: 'Center, Ljubljana', coords: [46.046, 14.486],
    dishes: [dish('Solatni krožnik s kvinojo', 'zelenjavna juha, sadje', true)],
  },
  {
    id: 'pica', name: 'Picerija Rožna', cuisine: 'Pica', tags: ['Pica', 'Hitra hrana'],
    price: 2.5, distance: 850, rating: 4.4, reviewCount: 75, open: true, closes: '22:00', benefits: false,
    diets: ['Vegetarijansko'], address: 'Rožna dolina, Ljubljana', coords: [46.045, 14.477],
    dishes: [dish('Pica klasika', 'juha, solata'), dish('Pica z zelenjavo', 'juha, solata', true)],
  },
  {
    id: 'sendvic', name: 'Sendvič postaja', cuisine: 'Sendviči', tags: ['Sendviči', 'Zajtrk', 'Hitra hrana'],
    price: 0.9, distance: 300, rating: 3.9, reviewCount: 38, open: true, closes: '14:00', benefits: true,
    diets: ['Vegetarijansko'], address: 'Večna pot, Ljubljana', coords: [46.0508, 14.4672],
    dishes: [dish('Sendvič s puranom', 'jogurt, sadje'), dish('Sendvič s sirom in zelenjavo', 'jogurt, sadje', true)],
  },
  {
    id: 'burger', name: 'Burger kotiček Rožna', cuisine: 'Burgerji', tags: ['Burgerji', 'Hitra hrana'],
    price: 2.9, distance: 700, rating: 4.3, reviewCount: 110, open: true, closes: '22:00', benefits: true,
    diets: ['Vegetarijansko', 'Brez laktoze'], address: 'Rožna dolina, Ljubljana', coords: [46.0478, 14.4728],
    dishes: [dish('Klasični burger, krompirček', 'solata, sok'), dish('Burger s fižolovo polpeto', 'krompirček, solata', true)],
  },
  {
    id: 'zeleni', name: 'Zeleni kotiček', cuisine: 'Veganska', tags: ['Veganska'],
    price: 1.6, distance: 800, rating: 4.5, reviewCount: 72, open: true, closes: '17:00', benefits: true,
    diets: ['Vegetarijansko', 'Vegansko', 'Brez laktoze', 'Brez glutena'], address: 'Vič, Ljubljana', coords: [46.0466, 14.4745],
    dishes: [dish('Buddha skleda s tofujem', 'juha, sadje', true), dish('Lečina enolončnica', 'kruh, solata', true)],
  },
  {
    id: 'kebab', name: 'Kebab hiša Vič', cuisine: 'Kebab', tags: ['Kebab', 'Hitra hrana', 'Orientalska'],
    price: 2.1, distance: 1100, rating: 4.0, reviewCount: 51, open: true, closes: '23:00', benefits: true,
    diets: ['Halal'], address: 'Tržaška cesta, Ljubljana', coords: [46.0455, 14.464],
    dishes: [dish('Kebab krožnik, pomfri', 'solata, jogurt'), dish('Falafel v tortilji', 'solata, jogurt', true)],
  },
  {
    id: 'gostilna', name: 'Gostilna pod Rožnikom', cuisine: 'Domača', tags: ['Domača', 'Tradicionalna'],
    price: 2.2, distance: 1300, rating: 4.6, reviewCount: 140, open: true, closes: '22:00', benefits: true,
    diets: ['Vegetarijansko', 'Brez glutena'], address: 'Rožna dolina, Ljubljana', coords: [46.0538, 14.4752],
    dishes: [dish('Ričet s klobaso', 'kruh, solata'), dish('Štruklji s skuto', 'juha, solata', true), dish('Svinjska pečenka, pire', 'juha, solata')],
  },
  {
    id: 'taqueria', name: 'Taqueria Vič', cuisine: 'Mehiška', tags: ['Mehiška'],
    price: 2.4, distance: 1400, rating: 4.5, reviewCount: 67, open: true, closes: '21:00', benefits: false,
    diets: ['Vegetarijansko', 'Brez glutena'], address: 'Vič, Ljubljana', coords: [46.0445, 14.4705],
    dishes: [dish('Tacos s piščancem', 'nachos, salsa'), dish('Burrito s fižolom', 'solata, salsa', true)],
  },
  {
    id: 'sushi', name: 'Sushi bar Rožna', cuisine: 'Morska hrana', tags: ['Morska hrana', 'Orientalska'],
    price: 3.5, distance: 1600, rating: 4.4, reviewCount: 45, open: false, closes: '21:00', benefits: false,
    diets: ['Brez laktoze'], address: 'Rožna dolina, Ljubljana', coords: [46.0432, 14.4785],
    dishes: [dish('Sushi krožnik', 'miso juha, solata'), dish('Vegi maki', 'miso juha', true)],
  },
  {
    id: 'indijska', name: 'Indijska kuhinja', cuisine: 'Indijska', tags: ['Indijska', 'Orientalska'],
    price: 2.8, distance: 950, rating: 4.7, reviewCount: 56, open: true, closes: '21:00', benefits: true,
    diets: ['Vegetarijansko', 'Vegansko', 'Brez glutena', 'Halal'], address: 'Vič, Ljubljana', coords: [46.047, 14.481],
    dishes: [dish('Piščančji curry, riž', 'juha, solata'), dish('Čičerikin curry', 'basmati riž, solata', true)],
  },
];

// More sample dishes for each type of restaurant, used to fill the menus of the other days.
const MORE_DISHES = {
  'Domača': [dish('Dunajski zrezek, pražen krompir', 'juha, solata'), dish('Pečenica, kislo zelje', 'kruh, solata'), dish('Jota', 'kruh, sadje', true), dish('Ocvrt sir, tatarska omaka', 'krompir, solata', true), dish('Njoki s smetanovo omako', 'juha, solata', true)],
  'Kitajska': [dish('Hrustljava raca, riž', 'juha, solata'), dish('Govedina s čebulo, riž', 'juha, solata'), dish('Ocvrti rezanci z zelenjavo', 'juha, solata', true), dish('Sladko-kisli piščanec, riž', 'juha, solata'), dish('Pomladni zavitki', 'juha, sadje', true)],
  'Orientalska': [dish('Falafel v piti', 'solata, sadje', true), dish('Humus s čičeriko', 'pita, solata', true), dish('Tabule', 'pita, sadje', true), dish('Pečen jajčevec s tahinijem', 'riž, solata', true)],
  'Solate': [dish('Grška solata', 'kruh, sadje', true), dish('Solata s čičeriko in avokadom', 'kruh, sadje', true), dish('Solata s tofujem', 'zelenjavna juha', true), dish('Zelenjavni zavitek', 'solata, sadje', true)],
  'Pica': [dish('Pica margerita', 'solata', true), dish('Pica s šunko in gobami', 'solata'), dish('Pica s tuno', 'solata'), dish('Pica štirje siri', 'solata', true), dish('Lazanja', 'solata')],
  'Sendviči': [dish('Sendvič s šunko in sirom', 'jogurt, sadje'), dish('Sendvič s tuno', 'jogurt, sadje'), dish('Topli toast s sirom', 'jogurt, sadje', true), dish('Tortilja z zelenjavo', 'jogurt, sadje', true)],
  'Burgerji': [dish('Burger s sirom, krompirček', 'solata, sok'), dish('Piščančji burger, krompirček', 'solata, sok'), dish('Dvojni burger, krompirček', 'solata, sok'), dish('Burger s halloumijem, krompirček', 'solata, sok', true)],
  'Veganska': [dish('Čičerikin curry, riž', 'solata, sadje', true), dish('Bučna juha s semeni', 'kruh, sadje', true), dish('Veganska lazanja', 'solata, sadje', true), dish('Polnjena paprika s kvinojo', 'solata, sadje', true)],
  'Kebab': [dish('Kebab v lepinji', 'solata, jogurt'), dish('Kebab v tortilji', 'solata, jogurt'), dish('Piščančji kebab, riž', 'solata, jogurt'), dish('Falafel krožnik', 'solata, humus', true)],
  'Mehiška': [dish('Quesadilla s sirom', 'solata, salsa', true), dish('Chili con carne, riž', 'nachos, solata'), dish('Burrito z govedino', 'solata, salsa'), dish('Enchilade s piščancem', 'riž, salsa'), dish('Fajitas z zelenjavo', 'tortilja, guacamole', true)],
  'Morska hrana': [dish('Maki z lososom', 'miso juha, solata'), dish('Maki s tuno', 'miso juha, solata'), dish('Pečen losos, riž', 'miso juha, solata'), dish('Ocvrti lignji, krompir', 'solata')],
  'Indijska': [dish('Piščanec tikka masala, riž', 'juha, solata'), dish('Dal z rižem', 'nan, solata', true), dish('Palak paneer', 'riž, solata', true), dish('Zelenjavni biryani', 'raita, solata', true), dish('Samosa', 'čatni, solata', true)],
};

// Vegan is a diet (see DIETS), not a type of food, so it is not listed here.
export const CUISINES = ['Kitajska', 'Pica', 'Burgerji', 'Tradicionalna', 'Kebab', 'Mehiška', 'Domača', 'Sendviči', 'Indijska', 'Morska hrana', 'Zajtrk', 'Hitra hrana', 'Orientalska'];

export const DIETS = ['Vegetarijansko', 'Vegansko', 'Brez glutena', 'Brez laktoze', 'Halal', 'Alergija na oreščke', 'Alergija na morsko hrano'];

// The menu covers this week. Days are counted from today: 0 is today (Monday) and 6 is Sunday.
export const FIRST_DAY = 0;
export const LAST_DAY = 6;
const WEEKDAYS = ['Pon', 'Tor', 'Sre', 'Čet', 'Pet', 'Sob', 'Ned'];
const NEAR_DAYS = { 0: 'Danes', 1: 'Jutri' };

export const dayName = day => NEAR_DAYS[day] ?? WEEKDAYS[day];
export const dayLabel = day => `${NEAR_DAYS[day] ? NEAR_DAYS[day] + ' - ' : ''}${WEEKDAYS[day]} ${7 + day}. 12.`;

// A restaurant's menu for one day. Days other than today get a different mix of three sample dishes.
export function menuFor(restaurant, day) {
  if (day === 0) return restaurant.dishes;
  const pool = [...restaurant.dishes, ...MORE_DISHES[restaurant.cuisine]];
  return [0, 1, 3].map(i => pool[(day + i) % pool.length]);
}

const REVIEW_POOL = [
  [5, 'Dobra hrana in prijazna postrežba.'], [4, 'Dobra izbira za kosilo med predavanji.'], [5, 'Porcije so velike, za bone res odlično razmerje.'],
  [4, 'Hitro postreženo, tudi ob največji gneči.'], [3, 'Hrana v redu, ampak ob 12:30 je dolga vrsta.'], [5, 'Juha je bila odlična, solata sveža.'],
  [4, 'Vegi možnost je bila presenetljivo dobra.'], [2, 'Tokrat je bila hrana mlačna. Upam, da je bila izjema.'], [4, 'Prijeten prostor, dovolj mest za sedenje.'],
  [5, 'Moj stalni izbor po vajah.'], [3, 'Solidno, nič posebnega. Sadje bi lahko bilo bolj sveže.'], [4, ''], [4, 'Dobro, a malo predaleč za kratek odmor.'],
  [5, 'Osebje je prijazno in zna razložiti meni.'], [3, 'Okusno, porcija pa bi bila lahko večja.'], [5, 'Priporočam, pred 12h skoraj ni vrste.'],
];
const REVIEW_NAMES = ['Ana', 'Luka', 'Nika', 'Jan', 'Eva', 'Žan', 'Maja', 'Tim', 'Lara', 'Nejc', 'Sara', 'Miha', 'Tjaša', 'Rok', 'Zala', 'Gal'];
const REVIEW_DATES = ['danes', 'danes', 'včeraj', 'včeraj', 'pred 2 dnevoma', 'pred 3 dnevi', 'pred 4 dnevi', 'pred 5 dnevi', 'pred 1 tednom', 'pred 1 tednom', 'pred 2 tednoma', 'pred 2 tednoma', 'pred 3 tedni', 'pred 1 mesecem'];

// Generates the same 7–13 sample reviews for a restaurant every time.
export function sampleReviews(restaurant) {
  const seed = [...restaurant.id].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 997, 7);
  const count = 7 + (seed % 7);
  return Array.from({ length: count }, (_, i) => {
    const [rating, text] = REVIEW_POOL[(seed + i * 5) % REVIEW_POOL.length];
    return {
      name: REVIEW_NAMES[(seed + i * 3) % REVIEW_NAMES.length],
      when: REVIEW_DATES[Math.min(i, REVIEW_DATES.length - 1)],
      rating,
      text,
    };
  });
}
