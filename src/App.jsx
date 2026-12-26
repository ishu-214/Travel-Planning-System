
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';

import { TravelProvider, useTravel } from './context/TravelContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import ScrollToTop from './components/ScrollToTop';
import AdminRoute from './components/AdminRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ExploreDestinations from './pages/ExploreDestinations';
import DestinationDetails from './pages/DestinationDetails';
import TripPlanner from './pages/TripPlanner';
import GeneratedItinerary from './pages/GeneratedItinerary';
import Hotels from './pages/Hotels';
import Activities from './pages/Activities';
import TravelerDashboard from './pages/TravelerDashboard';
import MyTrips from './pages/MyTrips';
import MyBookings from './pages/MyBookings';
import Checkout from './pages/Checkout';
import BookingConfirmation from './pages/BookingConfirmation';
import AdminDashboard from './pages/AdminDashboard';

// Dashboard Redirect
function DashboardRedirect() {
  const { user } = useTravel();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (
    user.role === 'Admin' &&
    user.email === 'admin@travelai.app'
  ) {
    return <Navigate to="/admin" replace />;
  }

  return <TravelerDashboard />;
}

// App Layout
function AppLayout() {
  const { pathname } = useLocation();

  const isDashboardRoute = [
    '/dashboard',
    '/my-trips',
    '/my-bookings',
    '/admin',
  ].some((path) => pathname.startsWith(path));

  const isAuthRoute = ['/login', '/register'].includes(pathname);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <ScrollToTop />

      <Navbar />

      <div style={{ flex: 1 }}>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Destinations */}
          <Route
            path="/destinations"
            element={<ExploreDestinations />}
          />

          <Route
            path="/destinations/:id"
            element={<DestinationDetails />}
          />

          {/* Trip Planner */}
          <Route path="/planner" element={<TripPlanner />} />

          <Route
            path="/itinerary"
            element={<GeneratedItinerary />}
          />

          <Route
            path="/itinerary/:id"
            element={<GeneratedItinerary />}
          />

          {/* Hotels and Activities */}
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/activities" element={<Activities />} />

          {/* Traveler Dashboard */}
          <Route
            path="/dashboard"
            element={<DashboardRedirect />}
          />

          <Route path="/my-trips" element={<MyTrips />} />

          <Route
            path="/my-bookings"
            element={<MyBookings />}
          />

          {/* Checkout */}
          <Route path="/checkout" element={<Checkout />} />

          <Route
            path="/booking-confirmation"
            element={<BookingConfirmation />}
          />

          <Route
            path="/booking-confirmation/:bookingId"
            element={<BookingConfirmation />}
          />

          {/* Admin Dashboard */}
          <Route element={<AdminRoute />}>
            <Route
              path="/admin"
              element={<AdminDashboard />}
            />
          </Route>

          {/* Invalid Routes */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </div>

      {/* Footer */}
      {!isDashboardRoute && !isAuthRoute && <Footer />}

      {/* Toast Notifications */}
      <ToastContainer />
    </div>
  );
}

// Main App
export default function App() {
  return (
    <TravelProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </TravelProvider>
  );
}
