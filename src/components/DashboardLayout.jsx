
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  CalendarCheck,
  Sparkles,
  Compass,
  Building2,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export default function DashboardLayout({ title, subtitle, action, children }) {
  const { user, trips, bookings } = useTravel();

  const displayName = user?.name || 'Alex Mercer';
  const displayRole = user?.tier || 'Explorer Plus';

  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const travelerLinks = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/my-trips', label: 'My Trips', icon: Map, badge: trips.length },
    { to: '/my-bookings', label: 'My Bookings', icon: CalendarCheck, badge: bookings.length },
    { to: '/planner', label: 'AI Trip Planner', icon: Sparkles },
  ];

  const discoverLinks = [
    { to: '/destinations', label: 'Destinations', icon: Compass },
    { to: '/hotels', label: 'Hotels', icon: Building2 },
  ];

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="sidebar-profile">
          <div className="sidebar-avatar">{initials}</div>
          <div>
            <div className="sidebar-profile-name">{displayName}</div>
            <div className="sidebar-profile-role">{displayRole}</div>
          </div>
        </div>

        <div className="sidebar-nav-group">
          <div className="sidebar-label">Workspace</div>

          {travelerLinks.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={18} />
                <span>{item.label}</span>

                {item.badge !== undefined && (
                  <span className="sidebar-link-badge">{item.badge}</span>
                )}
              </NavLink>
            );
          })}
        </div>

        <div className="sidebar-nav-group">
          <div className="sidebar-label">Explore & Manage</div>

          {discoverLinks.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </aside>

      <main className="dashboard-main fade-in">
        <div className="mobile-dash-tabs">
          {travelerLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `filter-chip ${isActive ? 'active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="dashboard-header">
          <div>
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}
          </div>

          {action}
        </div>

        {children}
      </main>
    </div>
  );
}
