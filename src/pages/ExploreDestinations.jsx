import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Compass, Sparkles } from 'lucide-react';
import { DESTINATIONS } from '../services/mockData';
import DestinationCard from '../components/DestinationCard';

const CATEGORIES = ['All', 'Beach', 'Mountain', 'City', 'Nature', 'Luxury'];
const REGIONS = ['All Regions', 'Europe', 'Asia'];

export default function ExploreDestinations() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState('All');
  const [region, setRegion] = useState('All Regions');
  const [sortBy, setSortBy] = useState('rating');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.country.toLowerCase().includes(q) ||
        dest.tagline.toLowerCase().includes(q);
      const matchesCategory = category === 'All' || dest.category === category;
      const matchesRegion = region === 'All Regions' || dest.region === region;
      return matchesQuery && matchesCategory && matchesRegion;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceFrom - b.priceFrom;
      if (sortBy === 'price-desc') return b.priceFrom - a.priceFrom;
      return b.rating - a.rating;
    });
  }, [query, category, region, sortBy]);

  return (
    <div className="fade-in">
      <section className="page-hero">
        <div className="container">
          <div className="hero-badge" style={{ marginBottom: 14 }}>
            <Compass size={14} />
            Curated Atlas
          </div>
          <h1>Explore Destinations</h1>
          <p>
            Discover sunlit Mediterranean coasts, snow-capped alpine valleys,
            and vibrant cultural capitals tailored to your style.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="toolbar-card">
            <div className="toolbar-top">
              <div className="input-wrap" style={{ flex: '1 1 280px' }}>
                <span className="input-icon">
                  <Search size={18} />
                </span>
                <input
                  type="text"
                  className="input input-with-icon"
                  placeholder="Search by city, country, or vibe..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <select
                className="select"
                style={{ width: 170 }}
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                aria-label="Filter by region"
              >
                {REGIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>

              <select
                className="select"
                style={{ width: 185 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort destinations"
              >
                <option value="rating">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div className="toolbar-chips">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginRight: 6 }}>
                <SlidersHorizontal size={14} />
                Style:
              </span>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-chip ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
            <p style={{ fontSize: 14.5, color: 'var(--text-muted)' }}>
              Showing <strong style={{ color: 'var(--text-heading)' }}>{filtered.length}</strong> curated destination{filtered.length === 1 ? '' : 's'}
            </p>
            <Link to="/planner" className="btn btn-secondary btn-sm">
              <Sparkles size={15} />
              Let AI Pick For Me
            </Link>
          </div>

          {filtered.length > 0 ? (
            <div className="grid-3">
              {filtered.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Search size={26} />
              </div>
              <h3>No matching destinations found</h3>
              <p>Try clearing your filters or searching for another country or travel style.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                  setRegion('All Regions');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
