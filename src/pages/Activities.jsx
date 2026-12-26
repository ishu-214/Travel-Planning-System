import { useState, useMemo } from 'react';
import { Compass, Search } from 'lucide-react';
import { ACTIVITIES } from '../services/mockData';
import ActivityCard from '../components/ActivityCard';

const CATEGORIES = ['All', 'Cruises', 'Adventure', 'Sightseeing', 'Wellness', 'Culture', 'Food & Drink'];

// Smaller activity cards
const SMALL_CSS = `
.activity-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 16px; }
.activity-grid > * > :first-child { height: 200px !important; min-height: 0 !important; aspect-ratio: auto !important; overflow: hidden; }
.activity-grid > * > :first-child img { width: 100%; height: 100%; object-fit: cover; }
.activity-grid > * > :nth-child(2) { padding: 14px !important; }
.activity-grid h3 { font-size: 16px !important; }
.activity-grid p { font-size: 13px !important; }
`;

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
      <style>{SMALL_CSS}</style>
      <div className="container" style={{ paddingTop: 36, paddingBottom: 56 }}>
        <h1 style={{ marginBottom: 6 }}>Tours & Activities</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>
          Sunset cruises, alpine rail journeys and cooking workshops, curated by locals.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 28 }}>
          {/* Filter sidebar */}
          <aside className="card card-body" style={{ flex: '1 1 230px', padding: 20, position: 'sticky', top: 96, maxHeight: 'calc(100vh - 112px)', overflowY: 'auto' }}>
            <div className="input-wrap" style={{ marginBottom: 20 }}>
              <span className="input-icon"><Search size={18} /></span>
              <input
                type="text"
                className="input input-with-icon"
                placeholder="Search tours..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <h3 style={{ fontSize: 15, marginBottom: 10 }}>Category</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    border: 'none',
                    borderRadius: 8,
                    cursor: 'pointer',
                    fontWeight: 600,
                    background: category === c ? 'var(--primary-50)' : 'transparent',
                    color: category === c ? 'var(--primary-700)' : 'var(--text-body)',
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </aside>

          {/* Results */}
          <main style={{ flex: '999 1 560px', minWidth: 0 }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
              Showing <strong>{filtered.length}</strong> experience{filtered.length === 1 ? '' : 's'}
            </p>

            {filtered.length > 0 ? (
              <div className="activity-grid">
                {filtered.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon"><Compass size={26} /></div>
                <h3>No activities found</h3>
                <p>Try a different search or category.</p>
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
          </main>
        </div>
      </div>
    </div>
  );
}