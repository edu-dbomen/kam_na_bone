// One restaurant: map, info, the day's menu and reviews.
import { useEffect, useRef, useState } from 'react';
import { useApp } from '../AppContext.js';
import { dayLabel, dayName, FIRST_DAY, LAST_DAY, menuFor, restaurants, sampleReviews } from '../data.js';
import { euro, meters, plural, street } from '../lib.js';
import CuisineIcon from './CuisineIcon.jsx';
import RestaurantMap from './RestaurantMap.jsx';
import ReviewDialog from './ReviewDialog.jsx';
import { DishName, Icon } from './ui.jsx';

const REVIEWS_PER_PAGE = 4;

export default function Detail({ id }) {
  const { desktop, route, navigate, saved, toggleSaved, reviews, addReview, showToast } = useApp();
  const [writingReview, setWritingReview] = useState(false);
  const r = restaurants.find(x => x.id === id);
  const isSaved = saved.includes(id);
  const myReviews = reviews[id] ?? [];
  const goBack = () => navigate(route.from ?? 'home');

  async function share() {
    const url = location.href;
    if (navigator.share) {
      await navigator.share({ title: `${r.name} - Kam na bone?`, url }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(url);
      showToast('Povezava je kopirana.');
    }
  }

  const directionsUrl = 'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='
    + encodeURIComponent(`${r.name}, ${r.address}`);

  // On a phone the map sits at the top of the page; on desktop it fills the right side.
  const map = (
    <div className={desktop ? 'detail-map desktop-map' : 'detail-map'}>
      {/* Clicking the map closes the restaurant and stays on the map, wherever it was opened from. */}
      <RestaurantMap restaurants={restaurants} selectedId={id} onDeselect={() => navigate('explore')} />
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
            {' - '}{r.rating.toFixed(1).replace('.', ',')} ★ ({r.reviewCount + myReviews.length})
          </p>
          <p className="meta">{street(r)} - {meters(r.distance)}</p>
          <p className="status">
            {r.open ? <span className="open">Odprto do {r.closes}</span> : 'Zaprto, odpre jutri ob 10:00'}
            {' - '}doplačilo {euro(r.price)}
          </p>
          <div className="detail-actions">
            <a className="btn" href={directionsUrl} target="_blank" rel="noreferrer">Pot do lokala</a>
            <button className="btn" onClick={share}>Deli</button>
            <button className="btn save" aria-pressed={isSaved} onClick={() => toggleSaved(r)}>
              <Icon name="star" />{isSaved ? 'Priljubljen' : 'Shrani'}
            </button>
          </div>
        </div>

        <section className="panel" aria-label="Dnevni meni">
          <DayMenu restaurant={r} />
        </section>
        <section className="panel reviews-panel" aria-label="Mnenja">
          <Reviews list={[...myReviews, ...sampleReviews(r)]} />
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

// The menu of one day. The arrows go through the days, from FIRST_DAY to LAST_DAY.
function DayMenu({ restaurant }) {
  const [day, setDay] = useState(0); // 0 = today
  return (
    <>
      <div className="day-nav">
        <button className="link" aria-label="Prejšnji dan" disabled={day === FIRST_DAY} onClick={() => setDay(day - 1)}>
          <Icon name="left" />{day > FIRST_DAY && dayName(day - 1)}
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

// Shows a few reviews and loads more when you scroll to the end of the list.
function Reviews({ list }) {
  const [shown, setShown] = useState(REVIEWS_PER_PAGE);
  const end = useRef(null); // an empty element after the last shown review

  useEffect(() => {
    if (!end.current) return; // everything is shown
    const observer = new IntersectionObserver(
      entries => { if (entries[0].isIntersecting) setShown(n => n + REVIEWS_PER_PAGE); },
      // Start loading a bit before the end comes into view.
      { root: end.current.closest('.scroll'), rootMargin: '0px 0px 240px 0px' },
    );
    observer.observe(end.current);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <>
      <div className="reviews-heading">
        <h2>MNENJA</h2>
        <span className="reviews-count">{plural(list.length, ['mnenje', 'mnenji', 'mnenja', 'mnenj'])}</span>
      </div>
      {list.slice(0, shown).map((review, i) => (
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
      {shown < list.length && <div ref={end} />}
    </>
  );
}
