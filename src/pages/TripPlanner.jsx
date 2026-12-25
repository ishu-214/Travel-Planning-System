import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Compass,
  Loader2,
  MapPin,
  Sparkles,
  Users,
  Wallet,
  Wand2,
} from 'lucide-react';
import { DESTINATIONS } from '../services/mockData';
import { useTravel } from '../context/TravelContext';

const INTEREST_OPTIONS = [
  'Beaches',
  'Culture',
  'Food & Dining',
  'Nature',
  'Adventure',
  'Wellness',
  'Nightlife',
  'Photography',
  'Shopping',
];

const BUDGET_OPTIONS = [
  { id: 'Budget', desc: 'Smart value stays & local eateries' },
  { id: 'Moderate', desc: '4-star comfort & curated tours' },
  { id: 'Luxury', desc: '5-star resorts & private experiences' },
];

const PACE_OPTIONS = [
  { id: 'Relaxed', desc: 'Slow mornings & ample leisure time' },
  { id: 'Balanced', desc: 'Ideal blend of sights & rest' },
  { id: 'Packed', desc: 'See every landmark each day' },
];

export default function TripPlanner() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { createItinerary } = useTravel();

  const initialDest = searchParams.get('destination') || 'santorini';
  const [destinationId, setDestinationId] = useState(
    DESTINATIONS.some((d) => d.id === initialDest) ? initialDest : 'santorini'
  );
  const [startDate, setStartDate] = useState('2027-05-14');
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [budget, setBudget] = useState('Moderate');
  const [pace, setPace] = useState('Balanced');
  const [interests, setInterests] = useState(['Beaches', 'Culture', 'Food & Dining']);
  const [notes, setNotes] = useState('');
  const [generating, setGenerating] = useState(false);

  const selectedDest =
    DESTINATIONS.find((d) => d.id === destinationId) || DESTINATIONS[0];

  const toggleInterest = (item) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setGenerating(true);
    setTimeout(() => {
      createItinerary({
        destinationId,
        startDate,
        days,
        travelers,
        budget,
        pace,
        interests,
        notes,
      });
      setGenerating(false);
      navigate('/itinerary');
    }, 900);
  };

  const estPerPerson =
    selectedDest.dailyBudget[budget.toLowerCase()] * Number(days);

  return (
    <div className="fade-in">
      <section className="page-hero">
        <div className="container">
          <div className="hero-badge" style={{ marginBottom: 14 }}>
            <Wand2 size={14} />
            AI Trip Architect
          </div>
          <h1>Design Your Personalized Trip</h1>
          <p>
            Share your travel dates, style, and interests. TravelAI builds a
            balanced day-by-day itinerary with estimated costs and curated stays.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="planner-layout">
            <form className="planner-card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
              <div>
                <h2 style={{ fontSize: 20, marginBottom: 4 }}>1. Where & When</h2>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 16 }}>
                  Pick your dream destination and trip length.
                </p>

                <div className="form-row" style={{ marginBottom: 16 }}>
                  <div className="form-group">
                    <label htmlFor="plan-dest" className="form-label">Destination</label>
                    <div className="input-wrap">
                      <span className="input-icon"><MapPin size={17} /></span>
                      <select
                        id="plan-dest"
                        className="select input-with-icon"
                        value={destinationId}
                        onChange={(e) => setDestinationId(e.target.value)}
                      >
                        {DESTINATIONS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name}, {d.country}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="plan-date" className="form-label">Start Date</label>
                    <div className="input-wrap">
                      <span className="input-icon"><Calendar size={17} /></span>
                      <input
                        id="plan-date"
                        type="date"
                        className="input input-with-icon"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="plan-days" className="form-label">Trip Duration (Days)</label>
                    <select
                      id="plan-days"
                      className="select"
                      value={days}
                      onChange={(e) => setDays(Number(e.target.value))}
                    >
                      {[3, 4, 5, 6, 7, 8, 10].map((n) => (
                        <option key={n} value={n}>{n} Days / {n - 1} Nights</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="plan-travelers" className="form-label">Number of Travelers</label>
                    <div className="input-wrap">
                      <span className="input-icon"><Users size={17} /></span>
                      <select
                        id="plan-travelers"
                        className="select input-with-icon"
                        value={travelers}
                        onChange={(e) => setTravelers(Number(e.target.value))}
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>{n} Traveler{n > 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />

              <div>
                <h2 style={{ fontSize: 20, marginBottom: 4 }}>2. Budget & Travel Pace</h2>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 16 }}>
                  Choose the comfort level and daily rhythm that suits you best.
                </p>

                <label className="form-label" style={{ display: 'block', marginBottom: 10 }}>
                  <Wallet size={14} style={{ verticalAlign: -2, marginRight: 6, color: 'var(--primary-600)' }} />
                  Budget Tier
                </label>
                <div className="selectable-pill-grid" style={{ marginBottom: 20 }}>
                  {BUDGET_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`selectable-card ${budget === opt.id ? 'active' : ''}`}
                      onClick={() => setBudget(opt.id)}
                    >
                      <span style={{ fontSize: 14.5 }}>{opt.id}</span>
                      <span style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--text-muted)' }}>
                        {opt.desc}
                      </span>
                    </button>
                  ))}
                </div>

                <label className="form-label" style={{ display: 'block', marginBottom: 10 }}>
                  <Compass size={14} style={{ verticalAlign: -2, marginRight: 6, color: 'var(--primary-600)' }} />
                  Itinerary Pace
                </label>
                <div className="selectable-pill-grid">
                  {PACE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`selectable-card ${pace === opt.id ? 'active' : ''}`}
                      onClick={() => setPace(opt.id)}
                    >
                      <span style={{ fontSize: 14.5 }}>{opt.id}</span>
                      <span style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--text-muted)' }}>
                        {opt.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <hr style={{ border: 'none', borderTop: '1px solid var(--border)' }} />

              <div>
                <h2 style={{ fontSize: 20, marginBottom: 4 }}>3. Interests & Special Requests</h2>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 14 }}>
                  Select everything you want prioritized in your generated schedule.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, marginBottom: 18 }}>
                  {INTEREST_OPTIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`filter-chip ${interests.includes(item) ? 'active' : ''}`}
                      onClick={() => toggleInterest(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <div className="form-group">
                  <label htmlFor="plan-notes" className="form-label">Additional Notes (Optional)</label>
                  <textarea
                    id="plan-notes"
                    className="textarea"
                    placeholder="e.g., Anniversary dinner, vegetarian dining, sunset photography spots..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block"
                disabled={generating}
              >
                {generating ? (
                  <>
                    <Loader2 size={19} className="spin" />
                    Crafting Your AI Itinerary...
                  </>
                ) : (
                  <>
                    <Sparkles size={19} />
                    Generate My AI Itinerary
                  </>
                )}
              </button>
            </form>

            {/* Live Preview Summary */}
            <aside className="sticky-sidebar-card">
              <div className="card" style={{ overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                  <img
                    src={selectedDest.image}
                    alt={selectedDest.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="card-body" style={{ padding: 24 }}>
                  <span className="badge badge-blue" style={{ marginBottom: 10 }}>
                    Live Trip Summary
                  </span>
                  <h3 style={{ fontSize: 21, marginBottom: 4 }}>
                    {selectedDest.name}, {selectedDest.country}
                  </h3>
                  <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 18 }}>
                    {selectedDest.tagline}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '14px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', fontSize: 14, marginBottom: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Duration</span>
                      <strong>{days} Days</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Travelers</span>
                      <strong>{travelers} Guest{travelers > 1 ? 's' : ''}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Budget & Pace</span>
                      <strong>{budget} • {pace}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Est. Total</span>
                      <strong style={{ color: 'var(--primary-700)', fontSize: 16 }}>
                        ${(estPerPerson * travelers).toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: 'var(--text-body)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                      <CheckCircle2 size={15} color="var(--success)" /> Day-by-day activity timeline
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                      <CheckCircle2 size={15} color="var(--success)" /> Matched hotel recommendation
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                      <CheckCircle2 size={15} color="var(--success)" /> Editable budget breakdown
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
