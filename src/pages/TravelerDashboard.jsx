import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Heart,
  Map,
  Sparkles,
  Wallet,
  Calendar,
  MapPin,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useTravel } from '../context/TravelContext';
import { DESTINATIONS } from '../services/mockData';

export default function TravelerDashboard() {
  const { user, trips, bookings, favorites } = useTravel();
  const displayName = user?.name?.split(' ')[0] || 'Alex';

  const activeBookings = bookings.filter((b) => b.status !== 'Cancelled');
  const totalBudget = activeBookings.reduce((sum, b) => sum + b.total, 0);
  const savedDestinations = DESTINATIONS.filter((d) => favorites.includes(d.id));

  const statusBadge = (status) => {
    if (status === 'Confirmed') return 'badge badge-success';
    if (status === 'Pending') return 'badge badge-warning';
    if (status === 'Cancelled') return 'badge badge-danger';
    return 'badge badge-blue';
  };

  return (
    <DashboardLayout
      title={`Welcome back, ${displayName}`}
      subtitle="Here is an overview of your upcoming journeys, bookings, and saved escapes."
      action={
        <Link to="/planner" className="btn btn-primary">
          <Sparkles size={16} />
          Plan New Trip
        </Link>
      }
    >
      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-card-icon"><Map size={21} /></div>
            <span className="badge badge-blue">Active</span>
          </div>
          <div>
            <div className="stat-card-value">{trips.length}</div>
            <div className="stat-card-label">Planned Trips</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-card-icon"><CalendarCheck size={21} /></div>
            <span className="badge badge-success">Verified</span>
          </div>
          <div>
            <div className="stat-card-value">{activeBookings.length}</div>
            <div className="stat-card-label">Active Bookings</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-card-icon"><Heart size={21} /></div>
            <span className="badge badge-blue">Wishlist</span>
          </div>
          <div>
            <div className="stat-card-value">{favorites.length}</div>
            <div className="stat-card-label">Saved Destinations</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-card-icon"><Wallet size={21} /></div>
            <span className="badge badge-blue">USD</span>
          </div>
          <div>
            <div className="stat-card-value">${totalBudget.toLocaleString()}</div>
            <div className="stat-card-label">Booked Total</div>
          </div>
        </div>
      </div>

      <div className="detail-layout" style={{ gridTemplateColumns: 'minmax(0, 1.45fr) minmax(280px, 0.85fr)' }}>
        {/* Upcoming Trips */}
        <div className="card card-body" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h2 style={{ fontSize: 19 }}>Upcoming Trips</h2>
            <Link to="/my-trips" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--primary-600)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {trips.slice(0, 3).map((trip) => (
              <div
                key={trip.id}
                style={{
                  display: 'flex',
                  gap: 16,
                  padding: 14,
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-page)',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <img
                  src={trip.image}
                  alt={trip.destinationName}
                  style={{ width: 88, height: 68, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-heading)', fontSize: 15.5, marginBottom: 2 }}>
                    {trip.title}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={13} color="var(--primary-600)" /> {trip.destinationName}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={13} color="var(--primary-600)" /> {trip.days} days
                    </span>
                  </div>
                </div>
                <span className={statusBadge(trip.status)}>{trip.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Saved Wishlist */}
        <div className="card card-body" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h2 style={{ fontSize: 19 }}>Saved Escapes</h2>
            <Link to="/destinations" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--primary-600)' }}>
              Explore
            </Link>
          </div>

          {savedDestinations.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {savedDestinations.map((dest) => (
                <Link
                  key={dest.id}
                  to={`/destinations/${dest.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: 10,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border)',
                    transition: 'border-color 180ms ease',
                  }}
                >
                  <img
                    src={dest.image}
                    alt={dest.name}
                    style={{ width: 54, height: 54, borderRadius: 10, objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--text-heading)' }}>{dest.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>From ${dest.priceFrom.toLocaleString()}</div>
                  </div>
                  <ArrowRight size={16} color="var(--primary-600)" />
                </Link>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              Heart any destination to keep it handy for your next AI itinerary.
            </p>
          )}
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="card" style={{ marginTop: 26, overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: 19 }}>Recent Bookings</h2>
          <Link to="/my-bookings" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--primary-600)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            Manage bookings <ArrowRight size={14} />
          </Link>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Reservation</th>
                <th>Dates</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.slice(0, 4).map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 700, color: 'var(--primary-700)' }}>{b.id}</td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-heading)' }}>{b.title}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{b.itemType} • {b.location}</div>
                  </td>
                  <td>{b.dateRange}</td>
                  <td style={{ fontWeight: 700 }}>${b.total.toLocaleString()}</td>
                  <td><span className={statusBadge(b.status)}>{b.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
