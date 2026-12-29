// The map screen: a map with a list of restaurants underneath (beside it on desktop).
import { useRef, useState } from 'react';
import { useApp } from '../AppContext.js';
import { classes, euro, findRestaurants, meters, NO_FILTERS, nullIfEmpty, plural, sortRestaurants } from '../lib.js';
import CuisineIcon from './CuisineIcon.jsx';
import RestaurantMap from './RestaurantMap.jsx';
import { FavouritesTitle, FilterButton, Icon, MatchedDishes, NoResults, OpenStatus, SearchBox } from './ui.jsx';

const DISTANCES = [100, 500, 1000, 2000, 5000];

export default function Explore() {
  const { desktop, navigate, query, filters, setFilters, sort, setSort, saved } = useApp();
  const [listExpanded, setListExpanded] = useState(false);
  const [hoveredId, setHoveredId] = useState(null); // card under the mouse; its pin is highlighted

  const list = sortRestaurants(findRestaurants(query, filters), sort, saved);
  const favourites = list.filter(r => saved.includes(r.id));
  const others = list.filter(r => !saved.includes(r.id));
  const distance = filters?.distance ?? NO_FILTERS.distance;

  function changeDistance(value) {
    setFilters(nullIfEmpty({ ...(filters ?? NO_FILTERS), distance: value }));
  }

  return (
    <section className="screen explore" aria-label="Razišči lokale">
      <div className="overview-map">
        <RestaurantMap restaurants={list} highlightedId={hoveredId} onLocate={() => setListExpanded(false)} />
      </div>

      {!desktop && <SearchBox className="map-search" />}

      <div className="map-toolbar">
        <button className="map-tool home" aria-label="Domov" onClick={() => navigate('home')}><Icon name="home" /></button>
        <FilterButton className="map-tool" />
        <label className={classes('map-tool distance', distance < NO_FILTERS.distance && 'active')}>
          <select aria-label="Največja razdalja" value={distance} onChange={e => changeDistance(Number(e.target.value))}>
            {DISTANCES.map(d => <option key={d} value={d}>{meters(d)}</option>)}
          </select>
        </label>
        <label className="map-tool sort">
          <select aria-label="Razvrsti lokale" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="">Priporočeno</option>
            <option value="price">Cena ↑</option>
            <option value="distance">Bližina</option>
            <option value="rating">Ocena</option>
          </select>
        </label>
      </div>

      <section className={classes('results-sheet', listExpanded && 'expanded')} aria-label="Seznam lokalov">
        <DragHandle expanded={listExpanded} onChange={setListExpanded} />
        <h2>{plural(list.length, ['lokal', 'lokala', 'lokali', 'lokalov'])} blizu FRI</h2>
        <div className="scroll results-list">
          {list.length === 0 && <NoResults />}
          {favourites.length > 0 && <h3 className="home-section"><FavouritesTitle /></h3>}
          {favourites.map(r => <ResultCard key={r.id} restaurant={r} onHover={setHoveredId} />)}
          {favourites.length > 0 && others.length > 0 && <h3 className="home-section divided">Ostali lokali</h3>}
          {others.map(r => <ResultCard key={r.id} restaurant={r} onHover={setHoveredId} />)}
        </div>
      </section>
    </section>
  );
}

// The bar at the top of the list: swipe up or down to expand or shrink the list, or tap to toggle it.
function DragHandle({ expanded, onChange }) {
  const drag = useRef({ startY: null, swiped: false });

  function pointerDown(e) {
    drag.current = { startY: e.clientY, swiped: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function pointerUp(e) {
    const moved = e.clientY - drag.current.startY;
    if (Math.abs(moved) < 20) return; // too short: treat it as a tap
    drag.current.swiped = true;
    onChange(moved < 0); // up expands, down shrinks
  }

  function click() {
    if (!drag.current.swiped) onChange(!expanded); // a swipe also ends with a click; ignore that one
    drag.current.swiped = false;
  }

  return (
    <button className="drag-handle" aria-label="Razširi ali skrči seznam" aria-expanded={expanded}
      onPointerDown={pointerDown} onPointerUp={pointerUp} onClick={click} />
  );
}

function ResultCard({ restaurant: r, onHover }) {
  const { navigate } = useApp();
  return (
    <button className="result-card" onClick={() => navigate('detail', r.id)}
      onMouseEnter={() => onHover(r.id)} onMouseLeave={() => onHover(null)}>
      <div>
        <h3>{r.name}</h3>
        <div className="meta"><CuisineIcon type={r.cuisine} />{r.cuisine} - <OpenStatus restaurant={r} /></div>
        <MatchedDishes restaurant={r} />
      </div>
      <div className="right">
        <div className="price"><Icon name="wallet" />{euro(r.price)}</div>
        <div className="meta"><Icon name="pin" />{meters(r.distance)}</div>
      </div>
    </button>
  );
}
