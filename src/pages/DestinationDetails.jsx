import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Coins,
  Globe,
  Heart,
  MapPin,
  Sparkles,
  Star,
  Sun,
  Plane,
} from 'lucide-react';
import { DESTINATIONS, HOTELS, ACTIVITIES } from '../services/mockData';
import { useTravel } from '../context/TravelContext';
import HotelCard from '../components/HotelCard';
import ActivityCard from '../components/ActivityCard';

export default function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favorites, toggleFavorite, createItinerary } = useTravel();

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

  return (
    <div className="fade-in">
      <div className="detail-hero">
        <img src={destination.image} alt={destination.name} />
        <div className="detail-hero-overlay">
          <div className="container">
            <Link
              to="/destinations"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#e0f2fe',
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 16,
              }}
            >
              <ArrowLeft size={16} />
              Back to Destinations
            </Link>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap' }}>
              <div>
                <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
                  <span className="badge badge-glass">{destination.category}</span>
                  <span className="badge badge-solid-blue">
                    <Star size={12} fill="#fff" /> {destination.rating.toFixed(1)} ({destination.reviews} reviews)
                  </span>
                </div>
                <h1 style={{ color: '#fff', fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', marginBottom: 6 }}>
                  {destination.name}
                </h1>
                <p style={{ color: 'rgba(219,234,254,0.92)', fontSize: 16.5, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={17} /> {destination.country} • {destination.region}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-outline-white"
                onClick={() => toggleFavorite(destination.id, destination.name)}
              >
                <Heart size={17} fill={isFav ? '#ef4444' : 'none'} color={isFav ? '#fca5a5' : '#fff'} />
                {isFav ? 'Saved to Wishlist' : 'Save Destination'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="detail-layout">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              {/* Overview */}
              <div className="card card-body" style={{ padding: 28 }}>
                <h2 style={{ fontSize: 22, marginBottom: 12 }}>About {destination.name}</h2>
                <p style={{ color: 'var(--text-body)', lineHeight: 1.75, marginBottom: 24 }}>
                  {destination.description}
                </p>

                <div className="grid-4" style={{ gap: 14 }}>
                  {[
                    { icon: Calendar, label: 'Best Time', value: destination.bestTime },
                    { icon: Sun, label: 'Avg Climate', value: destination.climate },
                    { icon: Coins, label: 'Currency', value: destination.currency },
                    { icon: Globe, label: 'Language', value: destination.language },
                  ].map((info) => {
                    const Icon = info.icon;
                    return (
                      <div
                        key={info.label}
                        style={{
                          padding: 14,
                          borderRadius: 'var(--radius-md)',
                          background: 'var(--primary-50)',
                          border: '1px solid var(--primary-100)',
                        }}
                      >
                        <Icon size={17} color="var(--primary-600)" style={{ marginBottom: 6 }} />
                        <div style={{ fontSize: 11.5, color: 'var(--text-subtle)', fontWeight: 700, textTransform: 'uppercase' }}>
                          {info.label}
                        </div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-heading)' }}>
                          {info.value}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Highlights */}
              <div className="card card-body" style={{ padding: 28 }}>
                <h2 style={{ fontSize: 22, marginBottom: 16 }}>Signature Highlights</h2>
                <div className="grid-2" style={{ gap: 14 }}>
                  {destination.highlights.map((h) => (
                    <div
                      key={h}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: 14,
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-page)',
                        border: '1px solid var(--border)',
                        fontWeight: 600,
                        color: 'var(--text-heading)',
                      }}
                    >
                      <CheckCircle2 size={18} color="var(--primary-600)" style={{ flexShrink: 0 }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Daily Budget Breakdown */}
              <div className="card card-body" style={{ padding: 28 }}>
                <h2 style={{ fontSize: 22, marginBottom: 16 }}>Estimated Daily Budget (per person)</h2>
                <div className="grid-3" style={{ gap: 14 }}>
                  {[
                    { tier: 'Budget', amount: destination.dailyBudget.budget, desc: 'Boutique guesthouses, local cafés, public transit' },
                    { tier: 'Moderate', amount: destination.dailyBudget.moderate, desc: '4-star stays, guided tours, waterfront dining' },
                    { tier: 'Luxury', amount: destination.dailyBudget.luxury, desc: '5-star resorts, private transfers, tasting menus' },
                  ].map((b) => (
                    <div
                      key={b.tier}
                      style={{
                        padding: 18,
                        borderRadius: 'var(--radius-lg)',
                        border: b.tier === 'Moderate' ? '1.5px solid var(--primary-500)' : '1px solid var(--border)',
                        background: b.tier === 'Moderate' ? 'var(--primary-50)' : 'var(--white)',
                      }}
                    >
                      <span className="badge badge-blue" style={{ marginBottom: 10 }}>{b.tier}</span>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--primary-900)' }}>
                        ${b.amount}<span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}> / day</span>
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6 }}>{b.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hotels */}
              <div>
                <h2 style={{ fontSize: 22, marginBottom: 16 }}>Recommended Stays in {destination.name}</h2>
                <div className="grid-2">
                  {(localHotels.length ? localHotels : HOTELS.slice(0, 2)).map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                  ))}
                </div>
              </div>

              {/* Activities */}
              <div>
                <h2 style={{ fontSize: 22, marginBottom: 16 }}>Top Experiences & Tours</h2>
                <div className="grid-2">
                  {(localActivities.length ? localActivities : ACTIVITIES.slice(0, 2)).map((activity) => (
                    <ActivityCard key={activity.id} activity={activity} />
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Action Card */}
            <aside className="sticky-sidebar-card">
              <div className="card card-body" style={{ padding: 26, boxShadow: 'var(--shadow-md)' }}>
                <span className="badge badge-blue" style={{ marginBottom: 12 }}>
                  <Sparkles size={12} /> AI Recommended
                </span>
                <div className="price-block" style={{ marginBottom: 18 }}>
                  <span className="price-label">Packages starting from</span>
                  <span className="price-value" style={{ fontSize: 32 }}>
                    ${destination.priceFrom.toLocaleString()}
                    <span> / person</span>
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '16px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginBottom: 20, fontSize: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Ideal Duration</span>
                    <strong>{destination.recommendedDays} Days</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Round-trip Flight Est.</span>
                    <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Plane size={14} color="var(--primary-600)" /> {destination.flightEstimate}
                    </strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Traveler Rating</span>
                    <strong>{destination.rating.toFixed(1)} / 5.0</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <button type="button" onClick={handlePlanThisTrip} className="btn btn-primary btn-lg btn-block">
                    <Sparkles size={17} />
                    Generate AI Itinerary
                  </button>
                  <Link to={`/planner?destination=${destination.id}`} className="btn btn-outline btn-block">
                    Customize in Planner
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
