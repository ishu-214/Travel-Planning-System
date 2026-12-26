import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Heart, MapPin, Sparkles, Star } from 'lucide-react';
import { DESTINATIONS, HOTELS, ACTIVITIES } from '../services/mockData';
import { useTravel } from '../context/TravelContext';
import HotelCard from '../components/HotelCard';
import ActivityCard from '../components/ActivityCard';

const TABS = ['Overview', 'Stays', 'Experiences', 'Budget'];

export default function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, createItinerary } = useTravel();
  const [tab, setTab] = useState('Overview');

  const destination = DESTINATIONS.find((d) => d.id === id) || DESTINATIONS[0];
  const isFav = favorites.includes(destination.id);
  const localHotels = HOTELS.filter((h) => h.destinationId === destination.id);
  const localActivities = ACTIVITIES.filter((a) => a.destinationId === destination.id);

  const handlePlanThisTrip = () => {
    createItinerary({
      destinationId: destination.id,
      days: destination.recommendedDays,
      travelers: 2,
      budget: 'Moderate',
      pace: 'Balanced',
      interests: ['Culture', 'Food & Dining'],
    });
    navigate('/itinerary');
  };

  const facts = [
    ['Best time', destination.bestTime],
    ['Climate', destination.climate],
    ['Currency', destination.currency],
    ['Language', destination.language],
  ];

  const budgets = [
    ['Budget', destination.dailyBudget.budget, 'Guesthouses, local cafés, public transit'],
    ['Moderate', destination.dailyBudget.moderate, '4-star stays, guided tours, waterfront dining'],
    ['Luxury', destination.dailyBudget.luxury, '5-star resorts, private transfers, tasting menus'],
  ];

  const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 };

  return (
    <div className="fade-in">
      <div className="container" style={{ paddingTop: 24, paddingBottom: 56 }}>
        <Link to="/destinations" style={{ ...row, display: 'inline-flex', gap: 6, marginBottom: 16, fontWeight: 600 }}>
          <ArrowLeft size={16} /> Back to Destinations
        </Link>

        {/* Hero */}
        <div style={{ position: 'relative', height: 420, borderRadius: 24, overflow: 'hidden' }}>
          <img src={destination.image} alt={destination.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', textAlign: 'center', padding: 32, paddingBottom: 72, background: 'linear-gradient(transparent 30%, rgba(8,20,50,0.85))', color: '#fff' }}>
            <h1 style={{ color: '#fff', fontSize: 'clamp(2.4rem, 6vw, 4rem)' }}>{destination.name}</h1>
            <p style={{ ...row, justifyContent: 'center' }}>
              <span><MapPin size={15} /> {destination.country}, {destination.region}</span>
              <span><Star size={15} fill="#fff" /> {destination.rating.toFixed(1)} ({destination.reviews} reviews)</span>
              <span>{destination.category}</span>
            </p>
          </div>
        </div>

        {/* Booking bar, overlaps the hero */}
        <div className="card card-body" style={{ ...row, position: 'relative', justifyContent: 'space-between', margin: '-40px auto 32px', width: '92%', padding: 20, boxShadow: 'var(--shadow-md)' }}>
          <div><small>From</small><div><strong style={{ fontSize: 26 }}>${destination.priceFrom.toLocaleString()}</strong> / person</div></div>
          <div><small>Duration</small><div><strong>{destination.recommendedDays} days</strong></div></div>
          <div><small>Flight estimate</small><div><strong>{destination.flightEstimate}</strong></div></div>
          <div style={{ ...row, gap: 10 }}>
            <button type="button" className="btn btn-outline" onClick={() => toggleFavorite(destination.id, destination.name)}>
              <Heart size={17} fill={isFav ? '#ef4444' : 'none'} /> {isFav ? 'Saved' : 'Save'}
            </button>
            <Link to={`/planner?destination=${destination.id}`} className="btn btn-outline">Customize</Link>
            <button type="button" className="btn btn-primary" onClick={handlePlanThisTrip}>
              <Sparkles size={17} /> Generate AI Itinerary
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ ...row, justifyContent: 'center', gap: 8, marginBottom: 28 }}>
          {TABS.map((t) => (
            <button key={t} type="button" aria-pressed={tab === t} className={`btn ${tab === t ? 'btn-primary' : 'btn-outline'}`} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'Overview' && (
          <div className="grid-2" style={{ gap: 40 }}>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 12 }}>About {destination.name}</h2>
              <p style={{ lineHeight: 1.75, marginBottom: 24 }}>{destination.description}</p>
              {facts.map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '12px 0', borderTop: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                  <strong style={{ textAlign: 'right' }}>{value}</strong>
                </div>
              ))}
            </div>
            <div>
              <h2 style={{ fontSize: 22, marginBottom: 12 }}>Highlights</h2>
              {destination.highlights.map((h) => (
                <div key={h} style={{ ...row, flexWrap: 'nowrap', gap: 12, padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                  <CheckCircle2 size={18} color="var(--primary-600)" style={{ flexShrink: 0 }} />
                  <strong>{h}</strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'Stays' && (
          <div className="grid-3">
            {(localHotels.length ? localHotels : HOTELS.slice(0, 3)).map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}

        {tab === 'Experiences' && (
          <div className="grid-3">
            {(localActivities.length ? localActivities : ACTIVITIES.slice(0, 3)).map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}

        {tab === 'Budget' && (
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {budgets.map(([tier, amount, desc]) => (
              <div key={tier} className="card card-body" style={{ ...row, justifyContent: 'space-between', padding: 20, marginBottom: 12 }}>
                <div><strong>{tier}</strong><p style={{ color: 'var(--text-muted)' }}>{desc}</p></div>
                <strong style={{ fontSize: 24 }}>${amount} / day</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}