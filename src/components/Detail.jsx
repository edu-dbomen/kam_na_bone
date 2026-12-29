// One restaurant: map, info, the day's menu and reviews.
import { useEffect, useRef, useState } from 'react';
import { useApp } from '../AppContext.js';
import { dayLabel, dayName, LAST_DAY, menuFor, restaurants, sampleReviews } from '../data.js';
import { euro, findRestaurants, meters, plural, street } from '../lib.js';
import CuisineIcon from './CuisineIcon.jsx';
import RestaurantMap from './RestaurantMap.jsx';
import ReviewDialog from './ReviewDialog.jsx';
import { DishName, Icon, OpenStatus } from './ui.jsx';

export default function Detail({ id }) {
  const { desktop, route, navigate, query, filters, saved, toggleSaved, reviews, addReview } = useApp();
  const [writingReview, setWritingReview] = useState(false);
  const [copied, setCopied] = useState(false); // the link was copied
  const r = restaurants.find(x => x.id === id);
  const isSaved = saved.includes(id);
  const goBack = () => navigate(route.from);
  const mapBox = useRef(null);
  // Where the list on the map screen started. That screen is still on the page during the first render.
  const [listTop] = useState(() => document.querySelector('.results-sheet')?.offsetTop);

  // On a phone, slide from the map screen's layout to this one, so the part under the map doesn't jump.
  useEffect(() => {
    if (desktop || !listTop || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const slide = mapBox.current.animate(
      { height: [`${listTop}px`, `${mapBox.current.offsetHeight}px`] },
      { duration: 250, easing: 'ease-out' },
    );
    return () => slide.cancel();
  }, []);

  // The map keeps showing only the search results, plus this restaurant if it is not one of them.
  const results = findRestaurants(query, filters);
  const onMap = results.includes(r) ? results : [...results, r];

  async function share() {
    const url = location.href;
    if (navigator.share) {
      await navigator.share({ title: `${r.name} - Kam na bone?`, url }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    }
  }

  const directionsUrl = 'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='
    + encodeURIComponent(`${r.name}, ${r.address}`);

  // On a phone the map sits at the top of the page; on desktop it fills the right side.
  const map = (
    <div ref={mapBox} className={desktop ? 'detail-map desktop-map' : 'detail-map'}>
      {/* Clicking the map closes the restaurant and stays on the map, wherever it was opened from. */}
      <RestaurantMap restaurants={onMap} selectedId={id} onDeselect={() => navigate('explore')} />
      {!desktop && <button className="icon-btn back" aria-label="Nazaj" onClick={goBack}><Icon name="back" /></button>}
    </div>
  );

  return (
    <section className="screen" aria-label={r.name}>
      <div className="scroll detail-content">
        {desktop && (
          <button className="desktop-back" onClick={goBack}>
            <Icon name="left" />{route.from === 'home' ? 'Seznam' : 'Zemljevid'}
          </button>
        )}
        {!desktop && map}

        <div className="detail-intro">
          <h1>{r.name}</h1>
          <p className="meta">
            <CuisineIcon type={r.cuisine} />{r.cuisine}{r.cuisine === 'Domača' && ' hrana'}
            {' - '}{r.rating ? `${r.rating} ★` : 'še ni ocen'}
          </p>
          <p className="meta">{street(r)} - {meters(r.distance)}</p>
          <p className="status">
            <span className="opening"><OpenStatus restaurant={r} /></span>
            {' - '}doplačilo {euro(r.price)}
          </p>
          <div className="detail-actions">
            <a className="btn" href={directionsUrl} target="_blank" rel="noreferrer">Pot do lokala</a>
            <button className="btn" onClick={share}>{copied ? 'Kopirano' : 'Deli'}</button>
            <button className="btn save" aria-pressed={isSaved} onClick={() => toggleSaved(id)}>
              <Icon name="star" />{isSaved ? 'Priljubljen' : 'Shrani'}
            </button>
          </div>
        </div>

        <section className="panel" aria-label="Dnevni meni">
          <DayMenu restaurant={r} />
        </section>
        <section className="panel reviews-panel" aria-label="Mnenja">
          <Reviews list={[...(reviews[id] ?? []), ...sampleReviews(r)]} />
        </section>
      </div>

      {desktop && map}

      <footer className="footer">
        <button className="btn primary" onClick={() => setWritingReview(true)}>Oddaj mnenje</button>
      </footer>

      {writingReview && (
        <ReviewDialog
          restaurant={r}
          onClose={() => setWritingReview(false)}
          onSubmit={review => { addReview(id, review); setWritingReview(false); }}
        />
      )}
    </section>
  );
}

// The menu of one day. The arrows go through the week, from today (0) to LAST_DAY.
function DayMenu({ restaurant }) {
  const [day, setDay] = useState(0);
  return (
    <>
      <div className="day-nav">
        <button className="link" aria-label="Prejšnji dan" disabled={day === 0} onClick={() => setDay(day - 1)}>
          <Icon name="left" />{day > 0 && dayName(day - 1)}
        </button>
        <span className="day-label" role="status">{dayLabel(day)}</span>
        <button className="link" aria-label="Naslednji dan" disabled={day === LAST_DAY} onClick={() => setDay(day + 1)}>
          {day < LAST_DAY && dayName(day + 1)}<Icon name="right" />
        </button>
      </div>
      {menuFor(restaurant, day).map(dish => (
        <div key={dish.name} className="dish"><DishName dish={dish} /><small>{dish.sides}</small></div>
      ))}
    </>
  );
}

function Reviews({ list }) {
  return (
    <>
      <div className="reviews-heading">
        <h2>MNENJA</h2>
        <span className="reviews-count">{plural(list.length, ['mnenje', 'mnenji', 'mnenja', 'mnenj'])}</span>
      </div>
      {list.map((review, i) => (
        <article key={i} className="review">
          <div className="review-meta">
            <strong>{review.name}</strong> - {review.when}{' '}
            <span className="review-stars" aria-label={`${review.rating} od 5 zvezdic`}>
              {'★'.repeat(review.rating)}<span className="off">{'★'.repeat(5 - review.rating)}</span>
            </span>
          </div>
          {review.text && <p>{review.text}</p>}
        </article>
      ))}
    </>
  );
}
