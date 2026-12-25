
import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Compass,
  Menu,
  X,
  Sparkles,
  LogOut,
  LayoutDashboard,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function Navbar() {
  const { user, logout } = useTravel();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isAdmin =
    user?.role === 'Admin' &&
    user?.email?.toLowerCase() === 'admin@travelai.app';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Destinations', to: '/destinations' },
    { label: 'Plan a Trip', to: '/planner' },
    { label: 'Hotels', to: '/hotels' },
    { label: 'Activities', to: '/activities' },
  ];

  const initials = user?.name
    ? user.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
    : 'TA';

  const dashboardPath = isAdmin ? '/admin' : '/dashboard';
  const dashboardLabel = isAdmin ? 'Admin Portal' : 'Dashboard';

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" aria-label="TravelAI Home">
            <span className="brand-logo-icon">
              <Compass size={21} strokeWidth={2.3} />
            </span>
            <span>
              Travel<span className="accent">AI</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            {user ? (
              <>
                <Link to={dashboardPath} className="nav-user-pill">
                  <span className="nav-avatar">{initials}</span>
                  <span>{user.name.split(' ')[0]}</span>
                </Link>

                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleLogout}
                  aria-label="Sign out"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  <Sparkles size={15} />
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}

        {user && (
          <NavLink
            to={dashboardPath}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            {dashboardLabel}
          </NavLink>
        )}

        <div className="mobile-drawer-actions">
          {user ? (
            <>
              <Link
                to={dashboardPath}
                className="btn btn-secondary btn-block"
              >
                <LayoutDashboard size={16} />
                {isAdmin ? 'Admin Portal' : 'Traveler Dashboard'}
              </Link>

              <button
                type="button"
                className="btn btn-outline btn-block"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-block">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-block">
                <Sparkles size={16} />
                Sign Up Free
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}
