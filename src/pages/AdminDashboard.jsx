import { useState } from 'react';
import {
  Users,
  Map,
  CalendarCheck,
  DollarSign,
  TrendingUp,
  Search,
  ShieldCheck,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { ADMIN_STATS, DESTINATIONS } from '../services/mockData';
import { useTravel } from '../context/TravelContext';

export default function AdminDashboard() {
  const { bookings } = useTravel();
  const [userSearch, setUserSearch] = useState('');

  const filteredUsers = ADMIN_STATS.recentUsers.filter((u) => {
    const q = userSearch.trim().toLowerCase();
    return (
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    );
  });

  const maxRev = Math.max(...ADMIN_STATS.revenueTrend.map((m) => m.value));

  const statusBadge = (status) => {
    if (status === 'VIP' || status === 'Confirmed') return 'badge badge-success';
    if (status === 'Active') return 'badge badge-blue';
    if (status === 'Pending') return 'badge badge-warning';
    return 'badge badge-danger';
  };

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Platform analytics, traveler accounts, booking velocity, and destination performance."
      action={
        <span className="badge badge-blue" style={{ padding: '8px 14px', fontSize: 13 }}>
          <ShieldCheck size={15} /> Live Frontend Preview
        </span>
      }
    >
      {/* KPI Row */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-card-icon"><Users size={21} /></div>
            <span className="badge badge-success">+12.4%</span>
          </div>
          <div>
            <div className="stat-card-value">{ADMIN_STATS.totalUsers.toLocaleString()}</div>
            <div className="stat-card-label">Registered Travelers</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-card-icon"><Map size={21} /></div>
            <span className="badge badge-success">+18.1%</span>
          </div>
          <div>
            <div className="stat-card-value">{ADMIN_STATS.activeTrips.toLocaleString()}</div>
            <div className="stat-card-label">Active AI Itineraries</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-card-icon"><CalendarCheck size={21} /></div>
            <span className="badge badge-blue">+9.6%</span>
          </div>
          <div>
            <div className="stat-card-value">{ADMIN_STATS.totalBookings.toLocaleString()}</div>
            <div className="stat-card-label">Total Bookings</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <div className="stat-card-icon"><DollarSign size={21} /></div>
            <span className="badge badge-success">+22.3%</span>
          </div>
          <div>
            <div className="stat-card-value">${(ADMIN_STATS.monthlyRevenue / 1000).toFixed(1)}K</div>
            <div className="stat-card-label">Monthly Gross Revenue</div>
          </div>
        </div>
      </div>

      {/* Analytics Row */}
      <div className="detail-layout" style={{ gridTemplateColumns: 'minmax(0, 1.35fr) minmax(280px, 0.9fr)', marginBottom: 28 }}>
        <div className="card card-body" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div>
              <h2 style={{ fontSize: 19 }}>Revenue Trend (USD Thousands)</h2>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Six-month booking revenue performance</p>
            </div>
            <span className="badge badge-blue">
              <TrendingUp size={13} /> H2 2026
            </span>
          </div>

          <div className="bar-chart">
            {ADMIN_STATS.revenueTrend.map((m) => (
              <div key={m.month} className="bar-col">
                <span className="bar-value">${m.value}K</span>
                <div
                  className="bar-fill"
                  style={{ height: `${Math.round((m.value / maxRev) * 145)}px` }}
                  title={`${m.month}: $${m.value}K`}
                />
                <span className="bar-label">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card card-body" style={{ padding: 24 }}>
          <h2 style={{ fontSize: 19, marginBottom: 16 }}>Top Destinations</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {DESTINATIONS.slice(0, 4).map((dest, idx) => (
              <div key={dest.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontWeight: 800, color: 'var(--primary-600)', width: 20 }}>
                  {idx + 1}
                </span>
                <img
                  src={dest.image}
                  alt={dest.name}
                  style={{ width: 46, height: 38, borderRadius: 8, objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-heading)' }}>{dest.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{dest.reviews} reviews</div>
                </div>
                <span className="badge badge-blue">{dest.rating.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Traveler Directory Table */}
      <div className="card" style={{ overflow: 'hidden', marginBottom: 26 }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <h2 style={{ fontSize: 19 }}>Recent Travelers</h2>
          <div className="input-wrap" style={{ width: 260 }}>
            <span className="input-icon"><Search size={16} /></span>
            <input
              type="text"
              className="input input-with-icon"
              style={{ paddingTop: 8, paddingBottom: 8 }}
              placeholder="Search users..."
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Traveler</th>
                <th>Trips</th>
                <th>Total Spent</th>
                <th>Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 700, color: 'var(--primary-700)' }}>{u.id}</td>
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-heading)' }}>{u.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{u.email}</div>
                  </td>
                  <td>{u.trips}</td>
                  <td style={{ fontWeight: 700 }}>{u.spent}</td>
                  <td>{u.joined}</td>
                  <td><span className={statusBadge(u.status)}>{u.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Platform Bookings */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: 19 }}>Latest Bookings Queue</h2>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Listing</th>
                <th>Type</th>
                <th>Dates</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 700, color: 'var(--primary-700)' }}>{b.id}</td>
                  <td style={{ fontWeight: 600, color: 'var(--text-heading)' }}>{b.title}</td>
                  <td>{b.itemType}</td>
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
