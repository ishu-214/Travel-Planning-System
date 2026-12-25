import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Sparkles,
  Trash2,
  Users,
  ArrowRight,
  Wallet,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useTravel } from '../context/TravelContext';

const TABS = ['All', 'Planned', 'Confirmed', 'Completed'];

export default function MyTrips() {
  const { trips, setTrips, createItinerary, addToast } = useTravel();
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();

  const filtered = trips.filter((t) => activeTab === 'All' || t.status === activeTab);

  const handleOpenItinerary = (trip) => {
    createItinerary({
      destinationId: trip.destinationId,
      startDate: trip.startDate,
      days: trip.days,
      travelers: trip.travelers,
      budget: trip.budget,
      pace: trip.pace,
      interests: trip.interests || [],
    });
    navigate('/itinerary');
  };

  const handleDelete = (tripId, title) => {
    setTrips((prev) => prev.filter((t) => t.id !== tripId));
    addToast(`Removed "${title}" from My Trips.`, 'info');
  };

  const statusBadge = (status) => {
    if (status === 'Confirmed') return 'badge badge-success';
    if (status === 'Completed') return 'badge badge-glass';
    return 'badge badge-blue';
  };

  return (
    <DashboardLayout
      title="My Trips"
      subtitle="Revisit your saved AI itineraries, adjust plans, or launch a fresh destination."
      action={
        <Link to="/planner" className="btn btn-primary">
          <Sparkles size={16} />
          Create New Trip
        </Link>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`filter-chip ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid-3">
          {filtered.map((trip) => (
            <article key={trip.id} className="media-card">
              <div className="media-card-img-wrap">
                <img src={trip.image} alt={trip.destinationName} className="media-card-img" />
                <div className="media-card-top-left">
                  <span className={statusBadge(trip.status)}>{trip.status}</span>
                </div>
                <div className="media-card-top-right">
                  <button
                    type="button"
                    className="fav-btn"
                    onClick={() => handleDelete(trip.id, trip.title)}
                    aria-label="Delete trip"
                    title="Delete trip"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="media-card-content">
                <div className="media-card-meta">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <MapPin size={14} color="var(--primary-600)" /> {trip.destinationName}
                  </span>
                  <span className="badge badge-blue">{trip.budget}</span>
                </div>

                <h3 className="media-card-title">{trip.title}</h3>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 13, color: 'var(--text-muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Calendar size={14} color="var(--primary-600)" /> {trip.days} Days
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Users size={14} color="var(--primary-600)" /> {trip.travelers} Traveler{trip.travelers > 1 ? 's' : ''}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Wallet size={14} color="var(--primary-600)" /> {trip.pace}
                  </span>
                </div>

                <div className="media-card-footer">
                  <div className="price-block">
                    <span className="price-label">Estimated Total</span>
                    <span className="price-value">${trip.estimatedTotal.toLocaleString()}</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleOpenItinerary(trip)}
                  >
                    Itinerary
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon"><Sparkles size={26} /></div>
          <h3>No trips in this category yet</h3>
          <p>Use the AI Trip Planner to generate a tailored multi-day itinerary and save it here.</p>
          <Link to="/planner" className="btn btn-primary">Plan a Trip</Link>
        </div>
      )}
    </DashboardLayout>
  );
}
