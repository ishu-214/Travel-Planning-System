import { Link, useNavigate } from 'react-router-dom';
import {
  BookmarkCheck,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Printer,
  RefreshCw,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function GeneratedItinerary() {
  const navigate = useNavigate();
  const { currentItinerary, saveItineraryToTrips, startCheckout, addToast } = useTravel();

  if (!currentItinerary) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h3>No itinerary generated yet</h3>
          <p>Use our AI Trip Planner to generate a personalized schedule.</p>
          <Link to="/planner" className="btn btn-primary">Open Trip Planner</Link>
        </div>
      </div>
    );
  }

  const {
    destination,
    recommendedHotel,
    dayPlans,
    costBreakdown,
    aiTips,
    title,
    days,
    travelers,
    budget,
    pace,
    interests,
    startDate,
  } = currentItinerary;

  const handleSave = () => {
    saveItineraryToTrips(currentItinerary);
  };

  const handleBookPackage = () => {
    startCheckout({
      itemType: 'Hotel',
      title: `${recommendedHotel.name} (${days}-Day Trip)`,
      location: recommendedHotel.location,
      dateRange: `Starts ${startDate} • ${days} Days`,
      nights: Math.max(days - 1, 1),
      guests: travelers,
      unitPrice: recommendedHotel.pricePerNight,
      image: recommendedHotel.image,
    });
    navigate('/checkout');
  };

  return (
    <div className="fade-in">
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap' }}>
            <div>
              <div className="hero-badge" style={{ marginBottom: 14 }}>
                <Sparkles size={14} />
                AI-Generated Itinerary Ready
              </div>
              <h1>{title}</h1>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 12, fontSize: 14.5, color: '#e0f2fe' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={16} /> {destination.name}, {destination.country}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Calendar size={16} /> {days} Days • From {startDate}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Users size={16} /> {travelers} Traveler{travelers > 1 ? 's' : ''}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Wallet size={16} /> {budget} • {pace}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline-white btn-sm"
                onClick={() => {
                  window.print();
                  addToast('Print dialog opened for your itinerary.', 'info');
                }}
              >
                <Printer size={15} /> Print
              </button>
              <Link to={`/planner?destination=${destination.id}`} className="btn btn-outline-white btn-sm">
                <RefreshCw size={15} /> Regenerate
              </Link>
              <button type="button" className="btn btn-white btn-sm" onClick={handleSave}>
                <BookmarkCheck size={16} /> Save to My Trips
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="detail-layout">
            {/* Day-by-Day Timeline */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {interests.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' }}>
                    Tailored for:
                  </span>
                  {interests.map((tag) => (
                    <span key={tag} className="badge badge-blue">{tag}</span>
                  ))}
                </div>
              )}

              {dayPlans.map((day) => (
                <article key={day.dayNumber} className="itinerary-day-card">
                  <div className="itinerary-day-header">
                    <div>
                      <span className="badge badge-solid-blue" style={{ marginBottom: 6 }}>
                        Day {day.dayNumber} • {day.dateLabel}
                      </span>
                      <h2 style={{ fontSize: 19 }}>{day.theme}</h2>
                    </div>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>
                      {day.items.length} curated stops
                    </span>
                  </div>

                  <div className="timeline">
                    {day.items.map((item) => (
                      <div key={item.id} className="timeline-item">
                        <div className="timeline-time">{item.time}</div>
                        <div>
                          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary-600)', marginBottom: 2 }}>
                            {item.slot}
                          </div>
                          <h3 style={{ fontSize: 16, marginBottom: 4 }}>{item.title}</h3>
                          <p style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{item.note}</p>
                        </div>
                        <div style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                          <span className="badge badge-blue">
                            {item.estimatedCost === 0 ? 'Free' : `$${item.estimatedCost} / guest`}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Right Sidebar */}
            <aside className="sticky-sidebar-card" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {/* Cost Summary */}
              <div className="card card-body" style={{ padding: 24, boxShadow: 'var(--shadow-md)' }}>
                <h3 style={{ fontSize: 18, marginBottom: 16 }}>Estimated Trip Budget</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 14, paddingBottom: 14, borderBottom: '1px solid var(--border)', marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Round-trip Flights</span>
                    <strong>${costBreakdown.flights.toLocaleString()}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Hotel Stay ({Math.max(days - 1, 1)} nights)</span>
                    <strong>${costBreakdown.hotel.toLocaleString()}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Curated Activities</span>
                    <strong>${costBreakdown.activities.toLocaleString()}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Dining & Local Transit</span>
                    <strong>${costBreakdown.mealsAndLocal.toLocaleString()}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                  <span style={{ fontWeight: 700, color: 'var(--text-heading)' }}>Total Estimate</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--primary-700)' }}>
                    ${costBreakdown.total.toLocaleString()}
                  </span>
                </div>
                <button type="button" onClick={handleBookPackage} className="btn btn-primary btn-block">
                  Book Recommended Stay
                </button>
              </div>

              {/* Recommended Hotel */}
              <div className="card" style={{ overflow: 'hidden' }}>
                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                  <img
                    src={recommendedHotel.image}
                    alt={recommendedHotel.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="card-body">
                  <span className="badge badge-blue" style={{ marginBottom: 8 }}>Matched Stay</span>
                  <h4 style={{ fontSize: 16.5, marginBottom: 4 }}>{recommendedHotel.name}</h4>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>
                    {recommendedHotel.location} • ${recommendedHotel.pricePerNight} / night
                  </p>
                  <button type="button" onClick={handleBookPackage} className="btn btn-secondary btn-sm btn-block">
                    Reserve This Hotel
                  </button>
                </div>
              </div>

              {/* AI Tips */}
              <div className="card card-body" style={{ background: 'var(--primary-50)', borderColor: 'var(--primary-100)' }}>
                <h4 style={{ fontSize: 15, color: 'var(--primary-900)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Clock size={16} color="var(--primary-600)" /> TravelAI Smart Tips
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5, color: 'var(--text-body)' }}>
                  {aiTips.map((tip) => (
                    <li key={tip} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <CheckCircle2 size={15} color="var(--primary-600)" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
