// Today's menus, favourites first. Cards on a phone, a table on desktop.
import { useState } from 'react';
import { useApp } from '../AppContext.js';
import { restaurants } from '../data.js';
import { classes, euro, matchesQuery, matchingDishes, meters, passesFilters, plural, street } from '../lib.js';
import CuisineIcon from './CuisineIcon.jsx';
import { DishName, FavButton, FavouritesTitle, Icon, MatchedDishes, NoResults, OpenStatus } from './ui.jsx';

export default function RestaurantList() {
  const { query, filters, saved, desktop, clearFilters } = useApp();

  const matching = restaurants.filter(r => matchesQuery(r, query));
  const shown = matching
    .filter(r => passesFilters(r, filters))
    .sort((a, b) => b.open - a.open || a.distance - b.distance);
  const hiddenFavourites = matching.filter(r => saved.includes(r.id) && !passesFilters(r, filters)).length;

  if (shown.length === 0) return <NoResults />;

  const favourites = shown.filter(r => saved.includes(r.id));
  const others = shown.filter(r => !saved.includes(r.id));
  const hasFavourites = favourites.length > 0 || hiddenFavourites > 0;

  const Title = desktop ? TableTitle : CardsTitle;
  const Item = desktop ? TableRow : Card;

  return (
    <div id="home-cards">
      {hasFavourites && <Title><FavouritesTitle /></Title>}
      {favourites.map(r => <Item key={r.id} restaurant={r} />)}
      {hiddenFavourites > 0 && (
        <p className="hidden-favs">
          {plural(hiddenFavourites, [
            'priljubljen lokal je skrit',
            'priljubljena lokala sta skrita',
            'priljubljeni lokali so skriti',
            'priljubljenih lokalov je skritih',
          ])} zaradi filtrov. <button className="link" onClick={clearFilters}>Počisti filtre</button>
        </p>
      )}
      {others.length > 0 && <Title divided={hasFavourites}>{hasFavourites ? 'Ostali lokali' : 'Vsi lokali'}</Title>}
      {others.map(r => <Item key={r.id} restaurant={r} />)}
    </div>
  );
}

// ---- Phone: cards that expand to show the menu ----

function CardsTitle({ children, divided }) {
  return <h3 className={classes('home-section', divided && 'divided')}>{children}</h3>;
}

function Card({ restaurant: r }) {
  const { navigate } = useApp();
  const [expanded, setExpanded] = useState(false);
  return (
    <article className={classes('home-card', expanded && 'is-expanded', !r.open && 'closed')}>
      <div className="card-row">
        <button className="card-toggle" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          <div className="card-heading">
            <h3>{r.name}</h3>
            <span className="price">{euro(r.price)}</span>
          </div>
          <div className="card-sub">
            <span className="meta"><CuisineIcon type={r.cuisine} />{r.cuisine} - <OpenStatus restaurant={r} /></span>
            <span className="dist">{meters(r.distance)}<Icon name="down" /></span>
          </div>
          {!expanded && <MatchedDishes restaurant={r} />}
        </button>
        <FavButton restaurant={r} />
      </div>
      {expanded && (
        <div className="home-menu">
          <div className="note">{street(r)}</div>
          {!r.open && <div className="note">Jutrišnji meni</div>}
          {r.dishes.map(dish => <div key={dish.name}><DishName dish={dish} /></div>)}
          <button className="link open-detail" onClick={() => navigate('detail', r.id)}>
            Odpri lokal<Icon name="right" />
          </button>
        </div>
      )}
    </article>
  );
}

// ---- Desktop: a table with up to three dishes per row ----

function TableTitle({ children, divided }) {
  return (
    <div className={classes('board-head', divided && 'divided')}>
      <h3 className="board-title">{children}</h3>
      {/* The column names are shown once, at the top. */}
      {!divided && (
        <>
          <span className="span3" aria-hidden="true">Meni dneva</span>
          <span className="num" aria-hidden="true">Doplačilo</span>
          <span className="num" aria-hidden="true">Razdalja</span>
        </>
      )}
    </div>
  );
}

function TableRow({ restaurant: r }) {
  const { navigate, query } = useApp();
  // Dishes that match the search come first, because narrow tables hide the third column.
  const matched = matchingDishes(r, query);
  const dishes = [...matched, ...r.dishes.filter(d => !matched.includes(d))];
  return (
    <article className={classes('board-row', !r.open && 'closed')}>
      <FavButton restaurant={r} />
      <div>
        <button className="board-name" onClick={() => navigate('detail', r.id)}>{r.name}</button>
        <div className="meta"><CuisineIcon type={r.cuisine} />{r.cuisine} - <OpenStatus restaurant={r} /></div>
      </div>
      {[0, 1, 2].map(i => (
        <div key={i} className={classes('dish-cell', matched.includes(dishes[i]) && 'matched')}
          title={dishes[i] && `${dishes[i].name} (${dishes[i].sides})`}>
          {dishes[i] && <DishName dish={dishes[i]} />}
        </div>
      ))}
      <div className="board-price">{euro(r.price)}</div>
      <div className="board-dist">{meters(r.distance)}</div>
    </article>
  );
}
