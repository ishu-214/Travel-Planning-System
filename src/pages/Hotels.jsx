import { useState, useMemo } from 'react';
import { Building2, Search, SlidersHorizontal } from 'lucide-react';
import { HOTELS } from '../services/mockData';
import HotelCard from '../components/HotelCard';

const TYPES = ['All', 'Boutique Resort', 'Overwater Villa', 'Mountain Lodge', 'Eco Resort', 'City Luxury', 'Coastal Hotel'];

export default function Hotels() {
  const [query, setQuery] = useState('');
  const [hotelType, setHotelType] = useState('All');
  const [maxPrice, setMaxPrice] = useState(800);
  const [sortBy, setSortBy] = useState('rating');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOTELS.filter((h) => {
      const matchesQ =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.location.toLowerCase().includes(q);
      const matchesType = hotelType === 'All' || h.type === hotelType;
      const matchesPrice = h.pricePerNight <= maxPrice;
      return matchesQ && matchesType && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePerNight - b.pricePerNight;
      if (sortBy === 'price-desc') return b.pricePerNight - a.pricePerNight;
      return b.rating - a.rating;
    });
  }, [query, hotelType, maxPrice, sortBy]);

  return (
    <div className="fade-in">
      <section className="page-hero">
        <div className="container">
          <div className="hero-badge" style={{ marginBottom: 14 }}>
            <Building2 size={14} />
            Verified Stays Collection
          </div>
          <h1>Hotels & Resorts</h1>
          <p>
            Handpicked coastal retreats, alpine lodges, and boutique city suites
            curated for comfort, design, and effortless location.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="toolbar-card">
            <div className="toolbar-top">
              <div className="input-wrap" style={{ flex: '1 1 260px' }}>
                <span className="input-icon"><Search size={18} /></span>
                <input
                  type="text"
                  className="input input-with-icon"
                  placeholder="Search hotel or city..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 220 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  Max: <strong style={{ color: 'var(--primary-700)' }}>${maxPrice}</strong>/nt
                </span>
                <input
                  type="range"
                  min={200}
                  max={800}
                  step={20}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--primary-600)' }}
                />
              </div>

              <select
                className="select"
                style={{ width: 185 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="rating">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <div className="toolbar-chips">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginRight: 6 }}>
                <SlidersHorizontal size={14} /> Type:
              </span>
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`filter-chip ${hotelType === t ? 'active' : ''}`}
                  onClick={() => setHotelType(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <p style={{ fontSize: 14.5, color: 'var(--text-muted)', marginBottom: 22 }}>
            Showing <strong style={{ color: 'var(--text-heading)' }}>{filtered.length}</strong> propert{filtered.length === 1 ? 'y' : 'ies'}
          </p>

          {filtered.length > 0 ? (
            <div className="grid-3">
              {filtered.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon"><Building2 size={26} /></div>
              <h3>No hotels match your criteria</h3>
              <p>Try raising your nightly price range or selecting a different property type.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setQuery('');
                  setHotelType('All');
                  setMaxPrice(800);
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
