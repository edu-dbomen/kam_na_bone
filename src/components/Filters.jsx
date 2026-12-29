// The filters screen. Changes are kept in a draft and applied with the button at the bottom.
// On desktop, when opened from the list, it is a sidebar next to the list and applies every change at once.
import { useState } from 'react';
import { useApp } from '../AppContext.js';
import { CUISINES, DIETS } from '../data.js';
import {
  euro, findRestaurants, homeHeading, MAX_PRICE, meters, NO_FILTERS, nullIfEmpty, plural, toggleItem,
} from '../lib.js';
import RestaurantList from './RestaurantList.jsx';
import RestaurantMap from './RestaurantMap.jsx';
import { Icon, StarPicker } from './ui.jsx';

// The distance slider is not linear: 100–500 m takes the first 42 %, 500 m–1 km the next 18 %, 1–5 km the rest.
const sliderFromDistance = m => (m <= 500 ? (m - 100) / 400 * 42 : m <= 1000 ? 42 + (m - 500) / 500 * 18 : 60 + (m - 1000) / 4000 * 40);
function distanceFromSlider(p) {
  const m = p <= 42 ? 100 + p / 42 * 400 : p <= 60 ? 500 + (p - 42) / 18 * 500 : 1000 + (p - 60) / 40 * 4000;
  return Math.round(m / 50) * 50;
}

const priceText = p => (p >= MAX_PRICE ? 'brez omejitve' : p <= 0 ? 'brez doplačila' : 'do ' + euro(p));

export default function Filters() {
  const { desktop, route, navigate, query, filters, setFilters } = useApp();
  const [draft, setDraft] = useState(filters ?? NO_FILTERS);
  const [dietsOpen, setDietsOpen] = useState(false);
  const live = desktop && route.from === 'home';
  const f = live ? filters ?? NO_FILTERS : draft; // what the form shows

  function change(changes) {
    const next = { ...f, ...changes };
    if (live) setFilters(nullIfEmpty(next));
    else setDraft(next);
  }

  const close = () => navigate(route.from);

  function apply() {
    setFilters(nullIfEmpty(draft));
    close();
  }

  const results = findRestaurants(query, f);
  const sliderPosition = sliderFromDistance(f.distance);

  return (
    <section className="screen" aria-label="Filtri">
      <header className="filter-header">
        {desktop
          ? <button className="icon-btn" onClick={close}>{live ? <><Icon name="close" />Skrij filtre</> : <><Icon name="left" />Zemljevid</>}</button>
          : <button className="icon-btn" onClick={close} aria-label="Zapri filtre"><Icon name="close" /></button>}
        <h1>Filtri</h1>
        <button className="link" onClick={() => change(NO_FILTERS)}>Ponastavi</button>
      </header>

      <div className="scroll filter-content">
        <section className="filter-section">
          <h2>Ponudba</h2>
          <div className="chips">
            {CUISINES.map(c => (
              <button key={c} className="chip" aria-pressed={f.cuisines.includes(c)}
                onClick={() => change({ cuisines: toggleItem(f.cuisines, c) })}>{c}</button>
            ))}
          </div>
        </section>

        <section className="filter-section distance-section">
          <div className="range-title">
            <h2><label htmlFor="distance">Razdalja</label></h2>
            <output htmlFor="distance">do {meters(f.distance)}</output>
          </div>
          <div className="range-wrap">
            <input type="range" id="distance" min="0" max="100" step="1"
              value={sliderPosition} style={{ '--fill': `${sliderPosition}%` }} aria-valuetext={meters(f.distance)}
              onChange={e => change({ distance: distanceFromSlider(Number(e.target.value)) })} />
          </div>
          <div className="distance-labels"><span>100 m</span><span>500 m</span><span>1 km</span><span>5 km</span></div>
        </section>

        <section className="filter-section price-section">
          <div className="range-title">
            <h2><label htmlFor="price">Največje doplačilo</label></h2>
            <output htmlFor="price">{priceText(f.price)}</output>
          </div>
          <div className="range-wrap">
            <input type="range" id="price" min="0" max={MAX_PRICE} step="0.01"
              value={f.price} style={{ '--fill': `${f.price / MAX_PRICE * 100}%` }} aria-valuetext={priceText(f.price)}
              onChange={e => change({ price: Number(e.target.value) })} />
          </div>
          <div className="range-labels"><span>brez</span><span>1 €</span><span>2 €</span><span>3 €</span><span>3,81 €</span></div>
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
      </div>

      <footer className="footer">
        <button className="btn primary" onClick={live ? close : apply}>
          {live ? 'Končano' : `Prikaži ${plural(results.length, ['lokal', 'lokala', 'lokale', 'lokalov'])}`}
        </button>
      </footer>

      {desktop && live && (
        <section className="filter-results scroll home-content" aria-label="Seznam lokalov">
          <div className="home-top">
            <h2>{homeHeading(query)}</h2>
            <span className="result-count" role="status">{plural(results.length, ['lokal', 'lokala', 'lokali', 'lokalov'])}</span>
          </div>
          <RestaurantList />
        </section>
      )}
      {desktop && !live && (
        <div className="overview-map desktop-map">
          <RestaurantMap restaurants={findRestaurants(query, filters)} />
        </div>
      )}
    </section>
  );
}
