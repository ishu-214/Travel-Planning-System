import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Globe, Mail, MapPin, Send, ShieldCheck } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function Footer() {
  const { addToast } = useTravel();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    addToast('Subscribed to TravelAI curated travel dispatches!', 'success');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand-logo">
              <span className="brand-logo-icon">
                <Compass size={20} strokeWidth={2.3} />
              </span>
              <span>
                Travel<span className="accent">AI</span>
              </span>
            </Link>
            <p>
              Intelligent travel planning crafted for modern explorers. Design
              personalized day-by-day itineraries, compare boutique stays, and
              manage bookings effortlessly in one serene workspace.
            </p>
            <div className="footer-socials">
              <a href="#top" onClick={(e) => { e.preventDefault(); addToast('Follow TravelAI on social channels soon!', 'info'); }} className="footer-social-btn" aria-label="Global community">
                <Globe size={16} />
              </a>
              <a href="mailto:hello@travelai.app" className="footer-social-btn" aria-label="Email TravelAI">
                <Mail size={16} />
              </a>
              <Link to="/destinations" className="footer-social-btn" aria-label="Explore destinations">
                <MapPin size={16} />
              </Link>
              <Link to="/admin" className="footer-social-btn" aria-label="Admin Portal">
                <ShieldCheck size={16} />
              </Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul className="footer-links">
              <li><Link to="/destinations">Destinations</Link></li>
              <li><Link to="/hotels">Featured Hotels</Link></li>
              <li><Link to="/activities">Local Activities</Link></li>
              <li><Link to="/planner">AI Trip Planner</Link></li>
              <li><Link to="/itinerary">Sample Itinerary</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Traveler Hub</h4>
            <ul className="footer-links">
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/my-trips">My Trips</Link></li>
              <li><Link to="/my-bookings">My Bookings</Link></li>
              <li><Link to="/checkout">Checkout</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            <ul className="footer-links">
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Create Account</Link></li>
              <li><Link to="/admin">Admin Portal</Link></li>
              <li><Link to="/booking-confirmation">Confirmation Demo</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-newsletter">
            <h4>Travel Dispatches</h4>
            <p>
              Weekly AI-curated destination guides, seasonal fare alerts, and
              insider hotel perks.
            </p>
            <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="footer-newsletter-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary btn-sm" aria-label="Subscribe">
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 TravelAI Inc. All rights reserved.</span>
          <div className="footer-bottom-links">
            <Link to="/destinations">Privacy Policy</Link>
            <Link to="/planner">Terms of Service</Link>
            <Link to="/hotels">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
