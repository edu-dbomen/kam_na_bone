// Content for the prototype. "Today" is Monday 7. 12. at 12:30, as in the Figma designs.
// The places are real (see places.js), but most of their menus are sample dishes.
import { PLACES } from './places.js';

export const FRI = [46.0502, 14.469];

const dish = (name, sides, vegi = false) => ({ name, sides, vegi });

// Sample dishes for each type of restaurant. Menus are put together from these.
const DISHES = {
  'Domača': [dish('Goveji golaž, polenta', 'juha, solata, jabolko'), dish('Zelenjavna rižota', 'bučna juha, solata, jogurt', true), dish('Pečen piščanec, krompir', 'juha, zelje, sadje'), dish('Dunajski zrezek, pražen krompir', 'juha, solata'), dish('Jota', 'kruh, sadje', true), dish('Ričet s klobaso', 'kruh, solata'), dish('Štruklji s skuto', 'juha, solata', true), dish('Svinjska pečenka, pire', 'juha, solata'), dish('Ocvrt sir, tatarska omaka', 'krompir, solata', true)],
  'Balkanska': [dish('Goveji čevapčiči v lepinji', 'čebula, solata'), dish('Burek s sirom', 'jogurt, sadje', true), dish('Goveja pleskavica, krompirček', 'solata, ajvar'), dish('Burek z mesom', 'jogurt, sadje'), dish('Zelenjavni sač', 'lepinja, solata', true), dish('Piščančja nabodala, riž', 'juha, solata'), dish('Prebranac', 'lepinja, solata', true)],
  'Italijanska': [dish('Špageti bolognese', 'solata, sadje'), dish('Testenine s paradižnikom in baziliko', 'juha, solata', true), dish('Lazanja', 'solata, sadje'), dish('Njoki s sirovo omako', 'juha, solata', true), dish('Testenine s piščancem in bučkami', 'juha, solata'), dish('Rižota z gobami', 'solata, sadje', true)],
  'Kitajska': [dish('Piščanec z zelenjavo, riž', 'kislo-pekoča juha, solata'), dish('Zelenjavni wok s tofujem', 'riž, sadje', true), dish('Hrustljava raca, riž', 'juha, solata'), dish('Govedina s čebulo, riž', 'juha, solata'), dish('Ocvrti rezanci z zelenjavo', 'juha, solata', true), dish('Sladko-kisli piščanec, riž', 'juha, solata')],
  'Azijska': [dish('Ramen s piščancem', 'solata, sadje'), dish('Pad thai s tofujem', 'juha, sadje', true), dish('Zeleni curry s piščancem, riž', 'juha, solata'), dish('Zelenjavni cmoki', 'miso juha, solata', true), dish('Riž z govedino in zelenjavo', 'juha, kimči'), dish('Riževi rezanci z zelenjavo', 'juha, solata', true)],
  'Orientalska': [dish('Falafel krožnik, humus', 'solata, pita, sadje', true), dish('Pita s halloumijem', 'solata, sadje', true), dish('Piščančji šiš, riž', 'solata, jogurt'), dish('Tabule', 'pita, sadje', true), dish('Pečen jajčevec s tahinijem', 'riž, solata', true)],
  'Solate': [dish('Solatni krožnik s kvinojo', 'zelenjavna juha, sadje', true), dish('Grška solata', 'kruh, sadje', true), dish('Solata s piščancem', 'kruh, sadje'), dish('Solata s čičeriko in avokadom', 'kruh, sadje', true), dish('Zelenjavni zavitek', 'solata, sadje', true)],
  'Pica': [dish('Pica klasika', 'juha, solata'), dish('Pica z zelenjavo', 'juha, solata', true), dish('Pica s šunko in gobami', 'solata'), dish('Pica margerita', 'solata', true), dish('Pica s tuno', 'solata'), dish('Pica štirje siri', 'solata', true)],
  'Sendviči': [dish('Sendvič s puranom', 'jogurt, sadje'), dish('Sendvič s sirom in zelenjavo', 'jogurt, sadje', true), dish('Sendvič s tuno', 'jogurt, sadje'), dish('Topli toast s sirom', 'jogurt, sadje', true), dish('Tortilja z zelenjavo', 'jogurt, sadje', true)],
  'Burgerji': [dish('Klasični burger, krompirček', 'solata, sok'), dish('Burger s fižolovo polpeto', 'krompirček, solata', true), dish('Burger s sirom, krompirček', 'solata, sok'), dish('Piščančji burger, krompirček', 'solata, sok'), dish('Burger s halloumijem, krompirček', 'solata, sok', true)],
  'Veganska': [dish('Buddha skleda s tofujem', 'juha, sadje', true), dish('Lečina enolončnica', 'kruh, solata', true), dish('Čičerikin curry, riž', 'solata, sadje', true), dish('Veganski burger, krompirček', 'solata, sok', true), dish('Polnjena paprika s kvinojo', 'solata, sadje', true)],
  'Kebab': [dish('Kebab krožnik, pomfri', 'solata, jogurt'), dish('Falafel v tortilji', 'solata, jogurt', true), dish('Kebab v lepinji', 'solata, jogurt'), dish('Piščančji kebab, riž', 'solata, jogurt'), dish('Falafel krožnik', 'solata, humus', true)],
  'Mehiška': [dish('Tacos s piščancem', 'nachos, salsa'), dish('Burrito s fižolom', 'solata, salsa', true), dish('Quesadilla s sirom', 'solata, salsa', true), dish('Chili con carne, riž', 'nachos, solata'), dish('Enchilade s piščancem', 'riž, salsa')],
  'Morska hrana': [dish('Sushi krožnik', 'miso juha, solata'), dish('Vegi maki', 'miso juha', true), dish('Maki z lososom', 'miso juha, solata'), dish('Pečen losos, riž', 'miso juha, solata'), dish('Maki s tuno', 'miso juha, solata')],
  'Indijska': [dish('Piščančji curry, riž', 'juha, solata'), dish('Čičerikin curry', 'basmati riž, solata', true), dish('Piščanec tikka masala, riž', 'juha, solata'), dish('Dal z rižem', 'nan, solata', true), dish('Palak paneer', 'riž, solata', true), dish('Zelenjavni biryani', 'raita, solata', true)],
};

// Vegan is a diet (see DIETS), not a type of food, so it is not listed here.
export const CUISINES = ['Kitajska', 'Pica', 'Burgerji', 'Tradicionalna', 'Kebab', 'Mehiška', 'Domača', 'Balkanska', 'Italijanska', 'Azijska', 'Sendviči', 'Indijska', 'Morska hrana', 'Hitra hrana', 'Orientalska'];

export const DIETS = ['Vegetarijansko', 'Vegansko', 'Brez glutena', 'Brez laktoze', 'Halal', 'Alergija na oreščke', 'Alergija na morsko hrano'];

// The menu covers this week. Days are counted from today: 0 is today (Monday) and 6 is Sunday.
export const FIRST_DAY = 0;
export const LAST_DAY = 6;
const WEEKDAYS = ['Pon', 'Tor', 'Sre', 'Čet', 'Pet', 'Sob', 'Ned'];
const NEAR_DAYS = { 0: 'Danes', 1: 'Jutri' };

export const dayName = day => NEAR_DAYS[day] ?? WEEKDAYS[day];
export const dayLabel = day => `${NEAR_DAYS[day] ? NEAR_DAYS[day] + ' - ' : ''}${WEEKDAYS[day]} ${7 + day}. 12.`;

// A restaurant's menu for one day: three dishes that change every day. Places that publish a menu use their
// own dishes, the others use sample dishes for their type.
export function menuFor(place, day) {
  const dishes = place.allDishes ?? DISHES[place.cuisine].filter(d => d.vegi || !place.vegiOnly);
  const start = [...place.id].reduce((sum, char) => sum + char.charCodeAt(0), day);
  return [0, 1, 3].map(i => dishes[(start + i) % dishes.length]);
}

// `dishes` is today's menu.
export const restaurants = PLACES.map(({ dishes: allDishes, ...place }) => {
  const restaurant = { ...place, allDishes };
  return { ...restaurant, dishes: menuFor(restaurant, 0) };
});

// Made-up reviews for the prototype. The places are real, so none of them are negative.
const REVIEW_POOL = [
  [5, 'Dobra hrana in prijazna postrežba.'], [4, 'Dobra izbira za kosilo med predavanji.'], [5, 'Porcije so velike, za bone res odlično razmerje.'],
  [4, 'Hitro postreženo, tudi ob največji gneči.'], [5, 'Juha je bila odlična, solata sveža.'], [4, 'Vegi možnost je bila presenetljivo dobra.'],
  [4, 'Prijeten prostor, dovolj mest za sedenje.'], [5, 'Moj stalni izbor po vajah.'], [4, ''], [5, 'Osebje je prijazno in zna razložiti meni.'],
  [5, 'Priporočam, pred 12h skoraj ni vrste.'], [4, 'Okusno in dovolj za cel popoldan.'],
];
const REVIEW_NAMES = ['Ana', 'Luka', 'Nika', 'Jan', 'Eva', 'Žan', 'Maja', 'Tim', 'Lara', 'Nejc', 'Sara', 'Miha', 'Tjaša', 'Rok', 'Zala', 'Gal'];
const REVIEW_DATES = ['danes', 'včeraj', 'včeraj', 'pred 2 dnevoma', 'pred 3 dnevi', 'pred 5 dnevi', 'pred 1 tednom', 'pred 2 tednoma', 'pred 3 tedni', 'pred 1 mesecem'];

// Generates the same 4–10 sample reviews for a restaurant every time.
export function sampleReviews(restaurant) {
  const seed = [...restaurant.id].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 997, 7);
  return Array.from({ length: 4 + (seed % 7) }, (_, i) => {
    const [rating, text] = REVIEW_POOL[(seed + i * 5) % REVIEW_POOL.length];
    return { name: REVIEW_NAMES[(seed + i * 3) % REVIEW_NAMES.length], when: REVIEW_DATES[i], rating, text };
  });
}
