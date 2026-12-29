// The filters screen. Every change applies at once, so the X, the button and the browser's back all just close the screen.
// On desktop it is a sidebar next to the list or the map, whichever it was opened from.
import { useEffect, useRef, useState } from 'react';
import { useApp } from '../AppContext.js';
import { CUISINES, DIETS } from '../data.js';
import { euro, findRestaurants, homeHeading, MAX_PRICE, meters, NO_FILTERS, plural, toggleItem } from '../lib.js';
import CuisineIcon from './CuisineIcon.jsx';
import RangeSlider from './RangeSlider.jsx';
import RestaurantList from './RestaurantList.jsx';
import RestaurantMap from './RestaurantMap.jsx';
import { Icon, StarPicker } from './ui.jsx';

// The distance slider is not linear: short distances get more room.
// Position 0 on the slider is 100 m, 42 is 500 m, and so on.
const POSITIONS = [0, 42, 60, 100];
const METRES = [100, 500, 1000, 5000];

function convert(value, from, to) {
  const i = Math.max(1, from.findIndex(end => value <= end));
  return to[i - 1] + (value - from[i - 1]) / (from[i] - from[i - 1]) * (to[i] - to[i - 1]);
}

const sliderFromDistance = metres => convert(metres, METRES, POSITIONS);
const distanceFromSlider = position => Math.round(convert(position, POSITIONS, METRES) / 50) * 50; // to the nearest 50 m

const DISTANCE_STOPS = METRES.map(m => ({ at: sliderFromDistance(m), label: meters(m) }));
const PRICE_STOPS = [
  { at: 0, label: 'brez' }, { at: 1, label: '1 €' }, { at: 2, label: '2 €' }, { at: 3, label: '3 €' },
  { at: MAX_PRICE, label: euro(MAX_PRICE) },
];

const priceText = p => (p >= MAX_PRICE ? 'brez omejitve' : p <= 0 ? 'brez doplačila' : 'do ' + euro(p));

export default function Filters() {
  const { desktop, route, navigate, query, filters: f, setFilters } = useApp();
  const [dietsOpen, setDietsOpen] = useState(false);
  const [moreBelow, setMoreBelow] = useState(false); // are there filters below the visible part?
  const end = useRef(null); // an empty element after the last filter
  const besideList = desktop && route.from === 'home';
  const results = findRestaurants(query, f);

  const close = () => navigate(route.from);
  const change = changes => setFilters({ ...f, ...changes });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setMoreBelow(!entry.isIntersecting),
      { root: end.current.parentElement },
    );
    observer.observe(end.current);
    return () => observer.disconnect();
  }, []);

  function changeDistance(position, usingKeys) {
    let distance = distanceFromSlider(position);
    // One arrow key press can be less than the 50 m rounding; then move a whole 50 m.
    if (usingKeys && distance === f.distance) distance += 50 * Math.sign(position - sliderFromDistance(distance));
    change({ distance });
  }

  return (
    <section className="screen" aria-label="Filtri">
      <header className="filter-header">
        <button className="icon-btn" onClick={close} aria-label={desktop ? undefined : 'Zapri filtre'}>
          <Icon name="close" />{desktop && 'Skrij filtre'}
        </button>
        <h1>Filtri</h1>
        <button className="link" onClick={() => setFilters(NO_FILTERS)}>Ponastavi</button>
      </header>

      <div className="scroll filter-content">
        <section className="filter-section">
          <h2>Ponudba</h2>
          <div className="chips">
            {CUISINES.map(c => (
              <button key={c} className="chip" aria-pressed={f.cuisines.includes(c)}
                onClick={() => change({ cuisines: toggleItem(f.cuisines, c) })}><CuisineIcon type={c} />{c}</button>
            ))}
          </div>
        </section>

        <section className="filter-section distance-section">
          <div className="range-title">
            <h2><label htmlFor="distance">Razdalja</label></h2>
            <output htmlFor="distance">do {meters(f.distance)}</output>
          </div>
          <RangeSlider id="distance" max={100} step={1} stops={DISTANCE_STOPS}
            value={sliderFromDistance(f.distance)} text={meters(f.distance)} onChange={changeDistance} />
        </section>

        <section className="filter-section price-section">
          <div className="range-title">
            <h2><label htmlFor="price">Največje doplačilo</label></h2>
            <output htmlFor="price">{priceText(f.price)}</output>
          </div>
          <RangeSlider id="price" max={MAX_PRICE} step={0.01} stops={PRICE_STOPS}
            value={f.price} text={priceText(f.price)} onChange={price => change({ price })} />
        </section>

        <section className="filter-section rating-section">
          <h2>Najnižja povprečna ocena</h2>
          {/* Clicking the selected star again clears the rating filter. */}
          <StarPicker value={f.rating} label="Najnižja povprečna ocena"
            onChange={n => change({ rating: n === f.rating ? 0 : n })} />
        </section>

        <label className="toggle-row">
          Samo lokali, ki so zdaj odprti
          <input type="checkbox" className="switch" checked={f.open} onChange={e => change({ open: e.target.checked })} />
        </label>
        <label className="toggle-row">
          Vključuje dodatne bonitete
          <input type="checkbox" className="switch" checked={f.benefits} onChange={e => change({ benefits: e.target.checked })} />
        </label>

        <section className="diet">
          <button className="diet-toggle" aria-expanded={dietsOpen} onClick={() => setDietsOpen(!dietsOpen)}>
            <span>Prehranske omejitve</span>
            {!dietsOpen && <span className="summary">{f.diets.join(', ')}</span>}
            <Icon name={dietsOpen ? 'up' : 'down'} />
          </button>
          {dietsOpen && (
            <div className="diet-options">
              {DIETS.map(d => (
                <label key={d}>
                  <input type="checkbox" checked={f.diets.includes(d)} onChange={() => change({ diets: toggleItem(f.diets, d) })} />
                  {d}
                </label>
              ))}
            </div>
          )}
        </section>
        <div ref={end} />
      </div>

      {/* Phones show no scrollbar, so an arrow tells that there is more. */}
      {!desktop && moreBelow && (
        <div className="scroll-hint">
          <button aria-label="Pokaži ostale filtre" onClick={() => end.current.scrollIntoView()}><Icon name="down" /></button>
        </div>
      )}

      <footer className="footer">
        {/* Beside the list, the number of results is already shown above it. */}
        <button className="btn primary" onClick={close}>
          {besideList ? 'Končano' : `Prikaži ${plural(results.length, ['lokal', 'lokala', 'lokale', 'lokalov'])}`}
        </button>
      </footer>

      {besideList && (
        <section className="filter-results scroll home-content" aria-label="Seznam lokalov">
          <div className="home-top">
            <h2>{homeHeading(query)}</h2>
            <span className="result-count" role="status">{plural(results.length, ['lokal', 'lokala', 'lokali', 'lokalov'])}</span>
          </div>
          <RestaurantList />
        </section>
      )}
      {desktop && !besideList && (
        <div className="overview-map desktop-map">
          <RestaurantMap restaurants={results} />
        </div>
      )}
    </section>
  );
}
