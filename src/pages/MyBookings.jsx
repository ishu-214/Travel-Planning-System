import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Building2, Eye, XCircle } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useTravel } from '../context/TravelContext';

const STATUS_TABS = ['All', 'Confirmed', 'Pending', 'Cancelled'];

export default function MyBookings() {
  const { bookings, cancelBooking } = useTravel();
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = bookings.filter(
    (b) => statusFilter === 'All' || b.status === statusFilter
  );

  const badgeClass = (status) => {
    if (status === 'Confirmed') return 'badge badge-success';
    if (status === 'Pending') return 'badge badge-warning';
    return 'badge badge-danger';
  };

  return (
    <DashboardLayout
      title="My Bookings"
      subtitle="Track confirmed stays, local experiences, payment receipts, and booking references."
      action={
        <Link to="/hotels" className="btn btn-primary">
          <Building2 size={16} />
          Browse Hotels
        </Link>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`filter-chip ${statusFilter === tab ? 'active' : ''}`}
            onClick={() => setStatusFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="card" style={{ overflow: 'hidden' }}>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Reservation</th>
                  <th>Dates</th>
                  <th>Guests</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((booking) => (
                  <tr key={booking.id}>
                    <td style={{ fontWeight: 700, color: 'var(--primary-700)', whiteSpace: 'nowrap' }}>
                      {booking.id}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <img
                          src={booking.image}
                          alt={booking.title}
                          style={{ width: 52, height: 42, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{booking.title}</div>
                          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                            {booking.itemType} • {booking.location}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>{booking.dateRange}</td>
                    <td>{booking.guests}</td>
                    <td style={{ fontWeight: 700, color: 'var(--text-heading)' }}>
                      ${booking.total.toLocaleString()}
                    </td>
                    <td>
                      <span className={badgeClass(booking.status)}>{booking.status}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link
                          to={`/booking-confirmation/${booking.id}`}
                          className="btn btn-secondary btn-sm"
                          title="View confirmation"
                        >
                          <Eye size={14} /> View
                        </Link>
                        {booking.status !== 'Cancelled' && (
                          <button
                            type="button"
                            className="btn btn-danger-outline btn-sm"
                            onClick={() => cancelBooking(booking.id)}
                          >
                            <XCircle size={14} /> Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon"><CalendarCheck size={26} /></div>
          <h3>No bookings under "{statusFilter}"</h3>
          <p>Explore our curated hotels and local activities to reserve your next experience.</p>
          <Link to="/hotels" className="btn btn-primary">Explore Hotels</Link>
        </div>
      )}
    </DashboardLayout>
  );
}
