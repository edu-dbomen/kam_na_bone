import { useEffect, useState } from 'react';
import { AppContext, useApp } from './AppContext.js';
import { restaurants } from './data.js';
import { findRestaurants } from './lib.js';
import { useMediaQuery, useStoredState } from './hooks.js';
import { SearchBox } from './components/ui.jsx';
import Home from './components/Home.jsx';
import Explore from './components/Explore.jsx';
import Filters from './components/Filters.jsx';
import Detail from './components/Detail.jsx';

// The list (home) or the map (explore), whichever was used last. The first visit starts on the map.
const LAST_PAGE_KEY = 'kam-last-page';
const lastPage = () => (localStorage.getItem(LAST_PAGE_KEY) === 'home' ? 'home' : 'explore');

// A route is { page, id, from }: page is home, explore, filters or detail;
// id is the restaurant on the detail page; from is the page that "back" returns to.
function routeFromUrl() {
  if (history.state) return history.state;
  const [page, id] = location.hash.slice(1).split('/');
  if (page === 'restaurant' && restaurants.some(r => r.id === id)) return { page: 'detail', id, from: lastPage() };
  if (page === 'home' || page === 'explore') return { page };
  if (page === 'filters') return { page: 'filters', from: lastPage() };
  return { page: lastPage() };
}

const urlFor = route => (route.page === 'detail' ? `#restaurant/${route.id}` : `#${route.page}`);

export default function App() {
  const desktop = useMediaQuery('(min-width: 900px)');
  const [route, setRoute] = useState(routeFromUrl);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(null); // null = no filters
  const [sort, setSort] = useState('');
  const [toast, setToast] = useState(null);
  const [saved, setSaved] = useStoredState('kam-saved', ['menza']);
  const [reviews, setReviews] = useStoredState('kam-reviews', {}); // { restaurantId: [review, ...] }

  // Browser back/forward buttons.
  useEffect(() => {
    history.replaceState(route, ''); // so "back" returns to the page the app opened on
    const onPopState = () => setRoute(routeFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route.page === 'home' || route.page === 'explore') localStorage.setItem(LAST_PAGE_KEY, route.page);
  }, [route]);

  useEffect(() => {
    const restaurant = restaurants.find(r => r.id === route.id);
    document.title = restaurant ? `${restaurant.name} - Kam na bone?` : 'Kam na bone?';
  }, [route]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  function navigate(page, id) {
    // Filters and detail pages remember where they were opened from.
    const from = route.page === 'filters' || route.page === 'detail' ? route.from : route.page;
    const next = { page, id, from };
    history.pushState(next, '', urlFor(next));
    setRoute(next);
  }

  // Wrapped in an object so showing the same message twice still restarts the timer.
  const showToast = text => setToast({ text });

  function search(text) {
    setQuery(text);
    // Searching from a page without results jumps to the map. Desktop filters opened from the list show results already.
    if (route.page === 'detail' || (route.page === 'filters' && route.from !== 'home')) navigate('explore');
  }

  function toggleSaved(restaurant) {
    const isSaved = saved.includes(restaurant.id);
    setSaved(isSaved ? saved.filter(id => id !== restaurant.id) : [...saved, restaurant.id]);
    showToast(isSaved ? `${restaurant.name} je odstranjen iz priljubljenih.` : `${restaurant.name} je med priljubljenimi.`);
  }

  function addReview(restaurantId, review) {
    setReviews({ ...reviews, [restaurantId]: [review, ...(reviews[restaurantId] ?? [])] });
    showToast('Hvala! Tvoje mnenje je objavljeno.');
  }

  function surprise() {
    const options = findRestaurants(query, filters).filter(r => r.open);
    if (options.length === 0) return showToast('Ni odprtih lokalov za izbrane filtre.');
    const pick = options[Math.floor(Math.random() * options.length)];
    navigate('detail', pick.id);
    showToast(`Danes poskusi: ${pick.name}`);
  }

  function clearFilters() {
    setFilters(null);
    showToast('Filtri so počiščeni.');
  }

  function resetSearch() {
    setQuery('');
    setFilters(null);
    setSort('');
  }

  const app = {
    desktop, route, navigate, query, search, filters, setFilters, clearFilters, resetSearch,
    sort, setSort, saved, toggleSaved, reviews, addReview, surprise, showToast,
  };

  return (
    <AppContext.Provider value={app}>
      <main id="app" data-route={route.page} aria-label="Kam na bone?">
        {desktop && <DesktopHeader />}
        {route.page === 'home' && <Home />}
        {route.page === 'explore' && <Explore />}
        {route.page === 'filters' && <Filters />}
        {route.page === 'detail' && <Detail key={route.id} id={route.id} />}
        {toast && <div className="toast" role="status">{toast.text}</div>}
      </main>
    </AppContext.Provider>
  );
}

function DesktopHeader() {
  const { route, navigate } = useApp();
  const onList = route.page === 'home' || (route.page !== 'explore' && route.from === 'home');
  return (
    <header className="desktop-header">
      <button className="desktop-brand" onClick={() => navigate('home')}>Kam na bone?</button>
      <SearchBox />
      <nav aria-label="Glavna navigacija">
        <button aria-current={onList ? 'page' : undefined} onClick={() => navigate('home')}>Seznam</button>
        <button aria-current={onList ? undefined : 'page'} onClick={() => navigate('explore')}>Zemljevid</button>
      </nav>
    </header>
  );
}
