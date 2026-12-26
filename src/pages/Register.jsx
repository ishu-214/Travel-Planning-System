import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import maldivesImg from '../assets/dest-maldives.jpg';

export default function Register() {
  const { register } = useTravel();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      setError('Please complete all required fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const result = register(name.trim(), email.trim(), password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setError('');
    navigate('/dashboard', { replace: true });
  };


  return (
    <div className="auth-page fade-in">
      <div className="auth-visual">
        <img src={maldivesImg} alt="Crystal clear Maldives lagoon villas" />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-content">
          <div className="hero-badge" style={{ marginBottom: 18 }}>
            <Sparkles size={14} />
            Join TravelAI Free
          </div>
          <h2>Plan smarter trips, save every favorite escape</h2>
          <p>
            Unlock unlimited AI itinerary drafts, curated hotel pricing, and a
            personal trip workspace designed for effortless exploration.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, color: '#e0f2fe' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={16} color="#86efac" /> Personalized multi-day schedules in seconds
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={16} color="#86efac" /> Save favorite destinations & compare stays
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={16} color="#86efac" /> Instant digital booking confirmations
            </span>
          </div>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-card">
          <h1>Create your account</h1>
          <p>Start planning your next journey in under a minute.</p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label htmlFor="reg-name" className="form-label">Full Name</label>
              <div className="input-wrap">
                <span className="input-icon"><User size={17} /></span>
                <input
                  id="reg-name"
                  type="text"
                  className="input input-with-icon"
                  placeholder="Alex Mercer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="reg-email" className="form-label">Email Address</label>
              <div className="input-wrap">
                <span className="input-icon"><Mail size={17} /></span>
                <input
                  id="reg-email"
                  type="email"
                  className="input input-with-icon"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="reg-password" className="form-label">Password</label>
              <div className="input-wrap">
                <span className="input-icon"><Lock size={17} /></span>
                <input
                  id="reg-password"
                  type="password"
                  className="input input-with-icon"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="reg-confirm" className="form-label">Confirm Password</label>
              <div className="input-wrap">
                <span className="input-icon"><Lock size={17} /></span>
                <input
                  id="reg-confirm"
                  type="password"
                  className="input input-with-icon"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>

            {error && <div className="form-error">{error}</div>}

            <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 4 }}>
              Create Account
              <ArrowRight size={17} />
            </button>
          </form>

          <p style={{ marginTop: 22, textAlign: 'center', fontSize: 14, color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--primary-600)', fontWeight: 700 }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
