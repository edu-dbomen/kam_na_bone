// Small building blocks used on several screens.
import { useState } from 'react';
import { useApp } from '../AppContext.js';
import { activeFilterCount, classes, findRestaurants, matchingDishes } from '../lib.js';
import CuisineIcon from './CuisineIcon.jsx';

// The star that marks favourites. The map pins use this path too.
export const STAR = 'M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3-5.6-3.1-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z';

const ICONS = {
  star: <path d={STAR} />,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  back: <path d="m14 5-7 7 7 7" />,
  left: <path d="M20 12H4m6-6-6 6 6 6" />,
  right: <path d="M4 12h16m-6-6 6 6-6 6" />,
  down: <path d="m6 9 6 6 6-6" />,
  up: <path d="m6 15 6-6 6 6" />,
  home: <path d="m3 10 9-7 9 7v10h-6v-7H9v7H3z" />,
  filters: <><path d="M4 6h7m4 0h5M4 12h2m4 0h10M4 18h10m4 0h2" /><circle cx="13" cy="6" r="2" /><circle cx="8" cy="12" r="2" /><circle cx="16" cy="18" r="2" /></>,
  map: <path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16" />,
  dice: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01" strokeWidth="3" /></>,
  locate: <><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /><path d="M12 1v4m0 14v4M1 12h4m14 0h4" /></>,
  wallet: <><path d="M20 7H5a2 2 0 0 1 0-4h13v4M4 7v13h17V7zm17 4h-6v5h6" /><path d="M17 13.5h.01" /></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
};

export function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;
}

export function SearchBox({ className }) {
  const { query, search } = useApp();
  return (
    <label className={classes('search', className)}>
      <Icon name="search" />
      <input type="search" aria-label="Išči po jedi, lokalu ali ulici" placeholder="Jed, lokal ali ulica" autoComplete="off"
        value={query} onChange={e => search(e.target.value)} />
      {query && (
        <button type="button" className="clear" aria-label="Počisti iskanje" onClick={() => search('')}>
          <Icon name="close" />
        </button>
      )}
    </label>
  );
}

// Opens the filters. When some are on, it also gets an X that clears them all.
export function FilterButton({ className }) {
  const { filters, clearFilters, navigate } = useApp();
  const count = activeFilterCount(filters);
  return (
    <div className="filter-group">
      <button className={classes(className, 'filter-btn', count > 0 && 'active')} onClick={() => navigate('filters')}>
        <Icon name="filters" />
        Filtri
        {count > 0 && <span className="filter-badge"><span className="visually-hidden">, aktivnih: </span>{count}</span>}
      </button>
      {count > 0 && (
        <button className={classes(className, 'clear-filters')} aria-label="Počisti filtre" title="Počisti filtre" onClick={clearFilters}>
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}

// Opens a random restaurant that is open now and fits the search and filters.
export function SurpriseButton() {
  const { query, filters, navigate } = useApp();
  const options = findRestaurants(query, filters).filter(r => r.open);
  const openRandom = () => navigate('detail', options[Math.floor(Math.random() * options.length)].id);
  return <button className="btn" disabled={options.length === 0} onClick={openRandom}><Icon name="dice" />Preseneti me</button>;
}

// Under the mouse the stars fill in as a preview. A click shows the real value again.
export function StarPicker({ value, onChange, label }) {
  const [hovered, setHovered] = useState(0);
  const filled = hovered || value;
  return (
    <div className="star-picker" role="group" aria-label={label} onPointerLeave={() => setHovered(0)}>
      {[1, 2, 3, 4, 5].map(n => (
        <button key={n} type="button" className={n <= filled ? 'selected' : ''} aria-pressed={n === value}
          aria-label={`${n} od 5 zvezdic`}
          onPointerEnter={e => e.pointerType === 'mouse' && setHovered(n)}
          onClick={() => { setHovered(0); onChange(n); }}>★</button>
      ))}
    </div>
  );
}

export function FavButton({ restaurant }) {
  const { saved, toggleSaved } = useApp();
  const isSaved = saved.includes(restaurant.id);
  return (
    <button className="fav" aria-pressed={isSaved} onClick={() => toggleSaved(restaurant.id)}
      aria-label={`${isSaved ? 'Odstrani iz priljubljenih' : 'Dodaj med priljubljene'}: ${restaurant.name}`}>
      <Icon name="star" />
    </button>
  );
}

export function FavouritesTitle() {
  return <span className="fav-title"><Icon name="star" />Priljubljeni</span>;
}

// Kept short so it fits on a card. `opens` is e.g. "danes ob 13:00" or "jutri ob 10:00".
export function OpenStatus({ restaurant: { open, closes, opens } }) {
  if (open) return <span className="open">odprto do {closes}</span>;
  return opens.startsWith('danes ob ') ? opens.replace('danes ob', 'zaprto do') : `odpre ${opens}`;
}

// The line under a restaurant's name, e.g. "Pica - odprto do 22:00".
export function TypeAndStatus({ restaurant }) {
  return <><CuisineIcon type={restaurant.cuisine} />{restaurant.cuisine} - <OpenStatus restaurant={restaurant} /></>;
}

export function DishName({ dish }) {
  return <>{dish.name}{dish.vegi && <span className="vegi">vegi</span>}</>;
}

// Shows on a card which dishes match the search, two at most.
export function MatchedDishes({ restaurant }) {
  const { query } = useApp();
  const dishes = matchingDishes(restaurant, query);
  if (dishes.length === 0) return null;
  return (
    <div className="matched-dishes">
      {dishes.slice(0, 2).map(d => d.name).join(' · ')}
      {dishes.length > 2 && ` +${dishes.length - 2}`}
    </div>
  );
}

export function NoResults() {
  const { resetSearch } = useApp();
  return (
    <div className="empty">
      <h2>Ni zadetkov</h2>
      <p>Poskusi drugo iskanje ali prilagodi filtre.</p>
      <button className="btn" onClick={resetSearch}>Ponastavi iskanje</button>
    </div>
  );
}
