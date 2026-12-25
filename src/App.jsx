import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { TravelProvider } from './context/TravelContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import ScrollToTop from './components/ScrollToTop';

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
import AdminRoute from "./components/AdminRoute";

function AppLayout() {
  const { pathname } = useLocation();
  const isDashboardRoute = ['/dashboard', '/my-trips', '/my-bookings', '/admin'].some(
    (p) => pathname.startsWith(p)
  );
  const isAuthRoute = ['/login', '/register'].includes(pathname);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Navbar />
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/destinations" element={<ExploreDestinations />} />
          <Route path="/destinations/:id" element={<DestinationDetails />} />
          <Route path="/planner" element={<TripPlanner />} />
          <Route path="/itinerary" element={<GeneratedItinerary />} />
          <Route path="/itinerary/:id" element={<GeneratedItinerary />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/dashboard" element={<TravelerDashboard />} />
          <Route path="/my-trips" element={<MyTrips />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/booking-confirmation" element={<BookingConfirmation />} />
          <Route path="/booking-confirmation/:bookingId" element={<BookingConfirmation />} />
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      {!isDashboardRoute && !isAuthRoute && <Footer />}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <TravelProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </TravelProvider>
  );
}
