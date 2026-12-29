import { useApp } from '../AppContext.js';
import { homeHeading } from '../lib.js';
import RestaurantList from './RestaurantList.jsx';
import { FilterButton, Icon, SearchBox, SurpriseButton } from './ui.jsx';

export default function Home() {
  const { desktop, query, navigate } = useApp();
  return (
    <section className="screen" aria-label="Današnja ponudba">
      {!desktop && <SearchBox />}
      <div className="scroll home-content">
        <div className="home-top">
          <h2>{homeHeading(query)}</h2>
          <div className="home-actions">
            <FilterButton className="btn" />
            {desktop && <SurpriseButton />}
          </div>
        </div>
        <RestaurantList />
      </div>
      {!desktop && (
        <footer className="footer home-footer">
          <button className="btn primary" onClick={() => navigate('explore')}><Icon name="map" />Razišči</button>
          <SurpriseButton />
        </footer>
      )}
    </section>
  );
}
