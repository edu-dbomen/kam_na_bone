# How the code works

"Kam na bone?" is a web app that helps students find a place that takes student meal vouchers (boni). It is a prototype: there is no server and no login. Everything runs in the browser.

It uses:

- **React** for the screens
- **Vite** to run and build the app
- **Leaflet** with OpenStreetMap for the map
- **plain CSS** in one file

## Running it

```
npm install      # once
npm run dev      # start the app while you work on it
npm run build    # make the final version in dist/
```

A push to `main` builds the app and puts it on GitHub Pages (`.github/workflows/deploy.yml`).

## The files

| File | What is in it |
| --- | --- |
| `index.html` | The empty page that React fills |
| `src/main.jsx` | Starts React and loads the font and styles |
| `src/App.jsx` | Shared state, moving between screens, desktop header |
| `src/AppContext.js` | `useApp()`, which gives any component the shared state |
| `src/hooks.js` | `useStoredState` (state saved in the browser) and `useMediaQuery` (phone or desktop) |
| `src/lib.js` | Search, filters, sorting and text formatting. No React here |
| `src/data.js` | Menus, types of food, diets and sample reviews |
| `src/places.js` | The list of 100 places |
| `src/styles.css` | All styles |

The screens and their parts are in `src/components/`:

| File | What is in it |
| --- | --- |
| `Home.jsx` | The list screen (Seznam) |
| `Explore.jsx` | The map screen (Zemljevid) |
| `Filters.jsx` | The filters screen (Filtri) |
| `RangeSlider.jsx` | The slider used for distance and price |
| `Detail.jsx` | One restaurant: info, menu by day, reviews |
| `RestaurantList.jsx` | The restaurants in the list: cards on a phone, a table on desktop |
| `RestaurantMap.jsx` | The map: moving it, clicks, adding the pins |
| `mapPins.js` | How the pins look, and which name labels are shown |
| `ReviewDialog.jsx` | The "Oddaj mnenje" window |
| `CuisineIcon.jsx` | The icon for each type of food |
| `ui.jsx` | Small shared parts: icons, search box, stars, buttons |

## The main idea

`App` keeps everything that more than one screen needs. It puts it in one object and shares it through a React context. A component takes what it needs:

```js
const { query, filters, navigate } = useApp();
```

When something in `App` changes, React redraws the screens that use it. For example, when you type "pica":

1. `SearchBox` calls `search('pica')`.
2. `App` saves the text in `query`.
3. The screen calls `findRestaurants(query, filters)` again.
4. The list and the map show the new results.

The shared state is:

| Name | What it is | Kept after a reload? |
| --- | --- | --- |
| `route` | Which screen is open | yes, in the browser's history |
| `query` | The search text | no |
| `filters` | The chosen filters. `NO_FILTERS` in `lib.js` means nothing is filtered | no |
| `sort` | The order chosen on the map screen | no |
| `saved` | Ids of favourites | yes, `kam-saved` in localStorage |
| `reviews` | Reviews written in this browser | yes, `kam-reviews` in localStorage |

`desktop` is also shared. It is true when the window is at least 900 px wide.

## Moving between screens

There is no router library. A route is a small object:

```js
{ page: 'detail', id: 'menza-bf', from: 'explore' }
```

- `page` is `home`, `explore`, `filters` or `detail`.
- `id` is the restaurant, only used on `detail`.
- `from` is the screen that "back" returns to.

`navigate(page, id)` changes the screen and the address, for example to `#restaurant/menza-bf`. The browser's back button works because each route is also saved in the browser's history. `routeFromUrl()` works out which screen to show when the app opens.

The app opens on the list or the map, whichever was used last (`kam-last-page` in localStorage). The first visit opens the map.

## Search

The search is in `lib.js`. Before comparing, it makes the text simpler:

- capitals and accents are removed, so "cevapi" finds "čevapi"
- "pizza" and "pica" count as the same word
- words of 6 letters or more lose the last two, so "piščanec" also finds "piščančji"

A restaurant is found if all words match the place (name, type, address). It is also found if one dish matches, with any other words matching the place. So "falafel vič" works, but two words from two different dishes do not count.

Search looks only at **today's** menu.

## Filters

Every change in `Filters.jsx` applies at once. The X and the "Prikaži" button both only close the screen.

When filters are on, the X joined to the "Filtri" button removes them all at once (`FilterButton` in `ui.jsx`). The search text stays.

On a phone, a fade with an arrow shows while there are more filters below. `Filters.jsx` watches an empty element after the last filter to know when you have reached the end.

`passesFilters` in `lib.js` decides if a restaurant fits. For types of food, one match is enough. For diets, the place must have all the chosen ones.

The distance slider is not even: short distances get more room, because they matter more. `POSITIONS` and `METRES` say which place on the slider means which distance, and `sliderFromDistance` and `distanceFromSlider` convert between the two. Both sliders snap to their labels when you use a mouse or finger, but not with the arrow keys. A click on a label moves the slider there.

## The map

Leaflet is not a React library, so `RestaurantMap.jsx` connects the two:

- **There is only one map in the whole app.** Each screen moves it into its own box. This way the map does not load again when you open a restaurant.
- **Pins are redrawn** when the results, the selected restaurant or the favourites change.
- **Name labels are hidden** when they would cover a pin or another label (`hideCrowdedLabels` in `mapPins.js`).

On a phone the map is tall on the map screen and short on the restaurant screen. `Detail.jsx` animates its height, so the part below slides up instead of jumping.

The screen decides which restaurants are on the map. The restaurant screen shows the search and filter results, plus the open restaurant if it is not one of them.

## The data

"Today" is always **Monday, 7. 12., 12:30**, as in the Figma designs. Whether a place is open is written in `places.js`. It is not calculated from the real time.

| Data | Where it comes from |
| --- | --- |
| Name, address, price, rating, opening hours, benefits | studentska-prehrana.si |
| Vegetarian and gluten-free | studentska-prehrana.si |
| Vegan, halal and lactose-free, some map positions | OpenStreetMap |
| Dishes of 21 places | studentska-prehrana.si |
| Dishes of the other places | **made up**, from `DISHES` in `data.js` |
| Type of food | chosen by us |
| Distance | estimated from FRI |
| Reviews | **made up**, from `REVIEW_POOL` in `data.js` |

`menuFor(restaurant, day)` picks three dishes for a day, where 0 is today and 6 is Sunday. It has no randomness, so the same place always has the same menu on the same day.

## Styles

`styles.css` starts with the phone styles, with a title above the part for each screen. The "Desktop" part at the end changes them for windows of at least 900 px. It holds only what is different on desktop.

Many sizes look like `calc(16 * var(--d))`. On a phone `--d` is exactly 1 px, so this is 16 px. On desktop it is 0.85 to 1 px, depending on the window's width, so the whole design scales together. A size that is the same on both is written only once, in the phone part.

Some layouts are different parts, not only different styles. Those use `desktop` in the code, for example cards or a table in `RestaurantList.jsx`.

## Where to change things

| I want to change… | Go to |
| --- | --- |
| A restaurant, or add one | `places.js` |
| Sample dishes or reviews | `data.js` |
| Types of food | `CUISINES` and `DISHES` in `data.js`, and an icon in `CuisineIcon.jsx` |
| Diets in the filters | `DIETS` in `data.js` |
| How search works | `matchesQuery` and `matchingDishes` in `lib.js` |
| A filter | `NO_FILTERS`, `passesFilters` and `activeFilterCount` in `lib.js`, then `Filters.jsx` |
| The order on the map screen | `sortRestaurants` in `lib.js` |
| The order in the list | `RestaurantList.jsx` |
| The pins | `pinIcon` in `mapPins.js` |
| Colours | the first line of `styles.css`. The pin colours are in `pinIcon` |

Every type of food needs an icon and dishes. Without them the app breaks for places of that type.
