import { useState, useMemo } from 'react';
import { Compass, Search, SlidersHorizontal } from 'lucide-react';
import { ACTIVITIES } from '../services/mockData';
import ActivityCard from '../components/ActivityCard';

const CATEGORIES = ['All', 'Cruises', 'Adventure', 'Sightseeing', 'Wellness', 'Culture', 'Food & Drink'];

export default function Activities() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACTIVITIES.filter((act) => {
      const matchesQ =
        !q ||
        act.title.toLowerCase().includes(q) ||
        act.location.toLowerCase().includes(q);
      const matchesCat = category === 'All' || act.category === category;
      return matchesQ && matchesCat;
    });
  }, [query, category]);

  return (
    <div className="fade-in">
      <section className="page-hero">
        <div className="container">
          <div className="hero-badge" style={{ marginBottom: 14 }}>
            <Compass size={14} />
            Local Experiences
          </div>
          <h1>Tours & Activities</h1>
          <p>
            From sunset catamaran voyages to alpine rail journeys and private
            culinary workshops, book unforgettable moments curated by locals.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="toolbar-card">
            <div className="toolbar-top">
              <div className="input-wrap" style={{ flex: '1 1 300px' }}>
                <span className="input-icon"><Search size={18} /></span>
                <input
                  type="text"
                  className="input input-with-icon"
                  placeholder="Search tours, cruises, workshops..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="toolbar-chips">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginRight: 6 }}>
                <SlidersHorizontal size={14} /> Category:
              </span>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`filter-chip ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <p style={{ fontSize: 14.5, color: 'var(--text-muted)', marginBottom: 22 }}>
            Showing <strong style={{ color: 'var(--text-heading)' }}>{filtered.length}</strong> experience{filtered.length === 1 ? '' : 's'}
          </p>

          {filtered.length > 0 ? (
            <div className="grid-3">
              {filtered.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon"><Compass size={26} /></div>
              <h3>No activities found</h3>
              <p>Try searching a different destination or switching the category filter.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
              >
                Show All Activities
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
