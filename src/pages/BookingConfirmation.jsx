import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Calendar,
  MapPin,
  Printer,
  Users,
  ArrowRight,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function BookingConfirmation() {
  const { bookingId } = useParams();
  const { bookings, lastBooking, addToast } = useTravel();

  const booking =
    bookings.find((b) => b.id === bookingId) || lastBooking || bookings[0];

  return (
    <section className="section fade-in">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirmation-icon">
            <CheckCircle2 size={42} strokeWidth={2.2} />
          </div>
          <span className="badge badge-success" style={{ marginBottom: 14 }}>
            Booking Confirmed
          </span>
          <h1 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', marginBottom: 10 }}>
            Your journey is officially reserved!
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 15.5, maxWidth: 540, margin: '0 auto 28px' }}>
            We have saved your reservation to your TravelAI workspace. Reference
            number <strong style={{ color: 'var(--primary-700)' }}>{booking.id}</strong> is ready whenever you need it.
          </p>

          <div
            style={{
              textAlign: 'left',
              background: 'var(--bg-page)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xl)',
              padding: 24,
              marginBottom: 28,
              display: 'grid',
              gridTemplateColumns: '140px 1fr',
              gap: 20,
              alignItems: 'center',
            }}
          >
            <img
              src={booking.image}
              alt={booking.title}
              style={{ width: '100%', height: 112, borderRadius: 14, objectFit: 'cover' }}
            />
            <div>
              <span className="badge badge-blue" style={{ marginBottom: 8 }}>
                {booking.itemType}
              </span>
              <h2 style={{ fontSize: 20, marginBottom: 8 }}>{booking.title}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 12 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <MapPin size={14} color="var(--primary-600)" /> {booking.location}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Calendar size={14} color="var(--primary-600)" /> {booking.dateRange}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Users size={14} color="var(--primary-600)" /> {booking.guests} Guest{booking.guests > 1 ? 's' : ''}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                <span style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>Total Paid</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: 'var(--primary-900)' }}>
                  ${booking.total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/my-bookings" className="btn btn-primary btn-lg">
              View My Bookings
              <ArrowRight size={17} />
            </Link>
            <button
              type="button"
              className="btn btn-outline btn-lg"
              onClick={() => {
                window.print();
                addToast('Printing booking confirmation receipt.', 'info');
              }}
            >
              <Printer size={17} />
              Print Receipt
            </button>
            <Link to="/" className="btn btn-ghost btn-lg">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
