
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import santoriniImg from '../assets/dest-santorini.jpg';

export default function Login() {
  const { login } = useTravel();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');


  const handleSubmit = (e) => {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password.trim()) {
      setError('Please enter both your email address and password.');
      return;
    }

    const result = login(normalizedEmail, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setError('');

    const user = result.user;

    if (
      user.role === 'Admin' &&
      user.email === 'admin@travelai.app'
    ) {
      navigate('/admin', { replace: true });
    } else {
      navigate('/dashboard', { replace: true });
    }
  };

  return (
    <div className="auth-page login-page fade-in">
      <div className="auth-visual">
        <img src={santoriniImg} alt="Santorini cliffside view" />

        <div className="auth-visual-overlay" />

        <div className="auth-visual-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            Welcome Back to TravelAI
          </div>

          <h2>Pick up right where your next adventure began</h2>

          <p>
            Manage your saved AI itineraries, track upcoming hotel stays, and
            access real-time booking confirmations in one calm dashboard.
          </p>

          <div className="login-trust-row">
            <span className="login-trust-item">
              <ShieldCheck size={16} color="#93c5fd" />
              Secure Sign-In
            </span>

            <span className="login-trust-item">
              <Compass size={16} color="#93c5fd" />
              Synced Across Devices
            </span>
          </div>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-card">
          <h1>Sign in to your account</h1>

          <p>
            Enter your credentials to access your trips and bookings.
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>

              <div className="input-wrap">
                <span className="input-icon">
                  <Mail size={17} />
                </span>

                <input
                  id="login-email"
                  type="email"
                  className="input input-with-icon"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="login-form-label-row">
                <label htmlFor="login-password" className="form-label">
                  Password
                </label>

                <a
                  href="#reset"
                  onClick={(e) => e.preventDefault()}
                  className="login-forgot-link"
                >
                  Forgot password?
                </a>
              </div>

              <div className="input-wrap">
                <span className="input-icon">
                  <Lock size={17} />
                </span>

                <input
                  id="login-password"
                  type="password"
                  className="input input-with-icon"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <label className="login-remember-label">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                style={{ accentColor: 'var(--primary-600)' }}
              />
              Keep me signed in on this device
            </label>

            {error && <div className="form-error">{error}</div>}

            <button
              type="submit"
              className="btn btn-primary btn-lg btn-block login-submit-btn"
            >
              Sign In
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="login-signup-prompt">
            New to TravelAI?{' '}
            <Link to="/register" className="login-signup-link">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
