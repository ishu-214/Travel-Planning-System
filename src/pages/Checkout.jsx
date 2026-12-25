import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  Calendar,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function Checkout() {
  const { user, checkoutItem, completeBooking } = useTravel();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [requests, setRequests] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('08/29');
  const [cvc, setCvc] = useState('842');
  const [error, setError] = useState('');

  const multiplier =
    checkoutItem.itemType === 'Hotel'
      ? Math.max(checkoutItem.nights || 1, 1)
      : Math.max(checkoutItem.guests || 1, 1);
  const subtotal = checkoutItem.unitPrice * multiplier;
  const taxes = Math.round(subtotal * 0.12);
  const serviceFee = 24;
  const total = subtotal + taxes + serviceFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setError('Please enter traveler name and email to complete reservation.');
      return;
    }
    setError('');
    const booking = completeBooking({ fullName: fullName.trim(), email: email.trim(), phone }, total);
    navigate(`/booking-confirmation/${booking.id}`);
  };

  return (
    <div className="fade-in">
      <section className="page-hero">
        <div className="container">
          <div className="hero-badge" style={{ marginBottom: 14 }}>
            <ShieldCheck size={14} />
            Secure Checkout
          </div>
          <h1>Confirm Your Reservation</h1>
          <p>Review your trip summary and enter traveler details to lock in instant confirmation.</p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <form className="checkout-layout" onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Guest Details */}
              <div className="planner-card">
                <h2 style={{ fontSize: 20, marginBottom: 18 }}>Traveler Details</h2>
                <div className="form-row" style={{ marginBottom: 16 }}>
                  <div className="form-group">
                    <label htmlFor="chk-name" className="form-label">Full Name *</label>
                    <div className="input-wrap">
                      <span className="input-icon"><User size={17} /></span>
                      <input
                        id="chk-name"
                        type="text"
                        className="input input-with-icon"
                        placeholder="Alex Mercer"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="chk-email" className="form-label">Email Address *</label>
                    <div className="input-wrap">
                      <span className="input-icon"><Mail size={17} /></span>
                      <input
                        id="chk-email"
                        type="email"
                        className="input input-with-icon"
                        placeholder="alex@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-row" style={{ marginBottom: 16 }}>
                  <div className="form-group">
                    <label htmlFor="chk-phone" className="form-label">Phone Number</label>
                    <div className="input-wrap">
                      <span className="input-icon"><Phone size={17} /></span>
                      <input
                        id="chk-phone"
                        type="tel"
                        className="input input-with-icon"
                        placeholder="+1 (555) 234-5678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="chk-guests" className="form-label">Guests</label>
                    <input
                      id="chk-guests"
                      type="text"
                      className="input"
                      value={`${checkoutItem.guests} Guest${checkoutItem.guests > 1 ? 's' : ''}`}
                      readOnly
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="chk-req" className="form-label">Special Requests (Optional)</label>
                  <textarea
                    id="chk-req"
                    className="textarea"
                    placeholder="Late check-in, high floor suite, airport pickup, dietary notes..."
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="planner-card">
                <h2 style={{ fontSize: 20, marginBottom: 16 }}>Payment Method</h2>

                <div className="grid-3" style={{ gap: 10, marginBottom: 20 }}>
                  {[
                    { id: 'card', label: 'Credit / Debit Card' },
                    { id: 'upi', label: 'UPI / Instant Pay' },
                    { id: 'wallet', label: 'TravelAI Wallet' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`selectable-card ${paymentMethod === m.id ? 'active' : ''}`}
                      onClick={() => setPaymentMethod(m.id)}
                    >
                      <CreditCard size={18} color="var(--primary-600)" />
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div className="form-group">
                      <label htmlFor="chk-card" className="form-label">Card Number (Demo UI)</label>
                      <input
                        id="chk-card"
                        type="text"
                        className="input"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="chk-exp" className="form-label">Expiry Date</label>
                        <input
                          id="chk-exp"
                          type="text"
                          className="input"
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="chk-cvc" className="form-label">Security Code</label>
                        <input
                          id="chk-cvc"
                          type="text"
                          className="input"
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ padding: 16, borderRadius: 'var(--radius-md)', background: 'var(--primary-50)', border: '1px solid var(--primary-100)', fontSize: 14, color: 'var(--primary-900)' }}>
                    Frontend preview mode: no real charge will be made when confirming this reservation.
                  </div>
                )}

                {error && <div className="form-error" style={{ marginTop: 14 }}>{error}</div>}
              </div>
            </div>

            {/* Order Summary */}
            <aside className="sticky-sidebar-card">
              <div className="card" style={{ overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                  <img
                    src={checkoutItem.image}
                    alt={checkoutItem.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="card-body" style={{ padding: 24 }}>
                  <span className="badge badge-blue" style={{ marginBottom: 10 }}>
                    {checkoutItem.itemType} Reservation
                  </span>
                  <h3 style={{ fontSize: 19, marginBottom: 6 }}>{checkoutItem.title}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 18 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={14} color="var(--primary-600)" /> {checkoutItem.location}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Calendar size={14} color="var(--primary-600)" /> {checkoutItem.dateRange}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '16px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', fontSize: 14, marginBottom: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>
                        ${checkoutItem.unitPrice} × {multiplier} {checkoutItem.itemType === 'Hotel' ? 'nights' : 'guests'}
                      </span>
                      <strong>${subtotal.toLocaleString()}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Taxes & Fees (12%)</span>
                      <strong>${taxes.toLocaleString()}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>TravelAI Concierge Fee</span>
                      <strong>${serviceFee}</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <span style={{ fontWeight: 700, color: 'var(--text-heading)' }}>Total Due</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--primary-700)' }}>
                      ${total.toLocaleString()}
                    </span>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg btn-block">
                    <Lock size={16} />
                    Confirm & Book Now
                  </button>
                  <p style={{ marginTop: 12, textAlign: 'center', fontSize: 12, color: 'var(--text-subtle)' }}>
                    Free cancellation up to 48 hours before arrival.
                  </p>
                </div>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </div>
  );
}
