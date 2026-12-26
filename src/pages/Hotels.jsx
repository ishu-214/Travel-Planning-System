import { useState, useMemo } from 'react';
import { Building2, Search } from 'lucide-react';
import { HOTELS } from '../services/mockData';
import HotelCard from '../components/HotelCard';

const TYPES = ['All', ...new Set(HOTELS.map((h) => h.type))];
const MAX_PRICE = Math.max(...HOTELS.map((h) => h.pricePerNight));

const LIST_CSS = `
.hotel-list { display: flex; flex-direction: column; gap: 20px; }
.hotel-row > :first-child { display: flex !important; flex-direction: row !important; width: 100%; }
.hotel-row > :first-child > :first-child { flex: 0 0 320px; height: auto !important; min-height: 260px; aspect-ratio: auto !important; position: relative; }
.hotel-row > :first-child > :first-child img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hotel-row > :first-child > :nth-child(2) { flex: 1; min-width: 0; }
@media (max-width: 700px) {
  .hotel-row > :first-child { flex-direction: column !important; }
  .hotel-row > :first-child > :first-child { flex: 0 0 220px; min-height: 220px; }
}
`;

export default function Hotels() {
  const [query, setQuery] = useState('');
  const [hotelType, setHotelType] = useState('All');
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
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
      <style>{LIST_CSS}</style>
      <div className="container" style={{ maxWidth: 1000, paddingTop: 36, paddingBottom: 56 }}>
        <h1 style={{ marginBottom: 6 }}>Hotels & Resorts</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
          Coastal retreats, mountain lodges and city suites.
        </p>

        {/* Compact filter bar */}
        <div className="card card-body" style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 14, padding: 16, marginBottom: 32 }}>
          <div className="input-wrap" style={{ flex: '1 1 240px' }}>
            <span className="input-icon"><Search size={18} /></span>
            <input
              type="text"
              className="input input-with-icon"
              placeholder="Search hotel or city..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <select className="select" style={{ width: 180 }} value={hotelType} onChange={(e) => setHotelType(e.target.value)}>
            {TYPES.map((t) => (
              <option key={t} value={t}>{t === 'All' ? 'All types' : t}</option>
            ))}
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            Max <strong>${maxPrice}</strong>
            <input
              type="range"
              min={60}
              max={MAX_PRICE}
              step={5}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ accentColor: 'var(--primary-600)' }}
            />
          </label>

          <select className="select" style={{ width: 185 }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
          Showing <strong>{filtered.length}</strong> propert{filtered.length === 1 ? 'y' : 'ies'}
        </p>

        <div className="hotel-list">
          {filtered.map((hotel) => (
            <div key={hotel.id} className="hotel-row">
              <HotelCard hotel={hotel} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon"><Building2 size={26} /></div>
            <h3>No hotels match your filters</h3>
            <p>Raise the price or choose a different type.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQuery('');
                setHotelType('All');
                setMaxPrice(MAX_PRICE);
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}