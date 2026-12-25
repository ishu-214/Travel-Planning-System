
import { createContext, useContext, useState, useCallback } from 'react';
import { INITIAL_TRIPS, INITIAL_BOOKINGS, HOTELS } from '../services/mockData';
import { generateAIItinerary } from '../services/aiPlanner';

const TravelContext = createContext(null);

export function TravelProvider({ children }) {
  // Load logged-in user from localStorage
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || null;
    } catch {
      return null;
    }
  });

  const [favorites, setFavorites] = useState(['santorini', 'maldives']);
  const [trips, setTrips] = useState(INITIAL_TRIPS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);

  const [currentItinerary, setCurrentItinerary] = useState(() =>
    generateAIItinerary({
      destinationId: 'santorini',
      days: 5,
      travelers: 2,
      budget: 'Moderate',
      pace: 'Balanced',
      interests: ['Beaches', 'Culture', 'Food & Dining'],
    })
  );

  const [checkoutItem, setCheckoutItem] = useState({
    itemType: 'Hotel',
    title: HOTELS[0].name,
    location: HOTELS[0].location,
    dateRange: 'May 14 – May 18, 2027',
    nights: 4,
    guests: 2,
    unitPrice: HOTELS[0].pricePerNight,
    image: HOTELS[0].image,
  });

  const [lastBooking, setLastBooking] = useState(INITIAL_BOOKINGS[0]);
  const [toasts, setToasts] = useState([]);

  // Toast notification
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();

    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  // Login
  const login = useCallback(
    (email, password, nameOverride) => {
      const normalizedEmail = email.trim().toLowerCase();

      const displayName =
        nameOverride ||
        normalizedEmail
          .split('@')[0]
          .replace(/[._-]/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());

      const isAdmin = normalizedEmail.includes('admin');

      const nextUser = {
        id: 'USR-2041',
        name: displayName || 'Alex Mercer',
        email: normalizedEmail,
        role: isAdmin ? 'Admin' : 'Traveler',
        memberSince: 'December 2026',
        tier: isAdmin ? 'Platform Admin' : 'Explorer Plus',
      };

      setUser(nextUser);

      // Save user in localStorage
      localStorage.setItem('user', JSON.stringify(nextUser));

      addToast(`Welcome back, ${nextUser.name}!`, 'success');

      return nextUser;
    },
    [addToast]
  );

  // Register
  const register = useCallback(
    (name, email) => {
      const normalizedEmail = email.trim().toLowerCase();

      const nextUser = {
        id: `USR-${Math.floor(2100 + Math.random() * 800)}`,
        name,
        email: normalizedEmail,
        role: 'Traveler',
        memberSince: 'December 2026',
        tier: 'Explorer',
      };

      setUser(nextUser);

      // Save registered user
      localStorage.setItem('user', JSON.stringify(nextUser));

      addToast(`Account created! Welcome to TravelAI, ${name}.`, 'success');

      return nextUser;
    },
    [addToast]
  );

  // Logout
  const logout = useCallback(() => {
    setUser(null);

    // Remove user from localStorage
    localStorage.removeItem('user');

    addToast('You have been signed out.', 'info');
  }, [addToast]);

  // Toggle Favorite
  const toggleFavorite = useCallback(
    (id, label) => {
      setFavorites((prev) => {
        const exists = prev.includes(id);

        addToast(
          exists
            ? `Removed ${label || 'item'} from saved list`
            : `Saved ${label || 'item'} to your wishlist`,
          exists ? 'info' : 'success'
        );

        return exists
          ? prev.filter((x) => x !== id)
          : [...prev, id];
      });
    },
    [addToast]
  );

  // Create Itinerary
  const createItinerary = useCallback(
    (preferences) => {
      const plan = generateAIItinerary(preferences);

      setCurrentItinerary(plan);

      addToast(`AI itinerary ready for ${plan.destination.name}!`, 'success');

      return plan;
    },
    [addToast]
  );

  // Save Itinerary to My Trips
  const saveItineraryToTrips = useCallback(
    (itinerary) => {
      const newTrip = {
        id: `trip-${Date.now().toString().slice(-6)}`,
        title: itinerary.title,
        destinationId: itinerary.destination.id,
        destinationName: `${itinerary.destination.name}, ${itinerary.destination.country}`,
        startDate: itinerary.startDate,
        endDate: itinerary.startDate,
        days: itinerary.days,
        travelers: itinerary.travelers,
        budget: itinerary.budget,
        pace: itinerary.pace,
        interests: itinerary.interests,
        estimatedTotal: itinerary.costBreakdown.total,
        status: 'Planned',
        image: itinerary.destination.image,
      };

      setTrips((prev) => [newTrip, ...prev]);

      addToast(`Saved "${itinerary.title}" to My Trips!`, 'success');

      return newTrip;
    },
    [addToast]
  );

  // Start Checkout
  const startCheckout = useCallback((item) => {
    setCheckoutItem(item);
  }, []);

  // Complete Booking
  const completeBooking = useCallback(
    (guestDetails, totalAmount) => {
      const bookingId = `BK-2027-${Math.floor(5000 + Math.random() * 4800)}`;

      const booking = {
        id: bookingId,
        itemType: checkoutItem.itemType,
        title: checkoutItem.title,
        location: checkoutItem.location,
        dateRange: checkoutItem.dateRange,
        guests: checkoutItem.guests,
        total: totalAmount,
        status: 'Confirmed',
        bookedAt: new Date().toISOString().slice(0, 10),
        image: checkoutItem.image,
        guestName: guestDetails.fullName,
        guestEmail: guestDetails.email,
      };

      setBookings((prev) => [booking, ...prev]);

      setLastBooking(booking);

      addToast(`Booking ${bookingId} confirmed!`, 'success');

      return booking;
    },
    [checkoutItem, addToast]
  );

  // Cancel Booking
  const cancelBooking = useCallback(
    (bookingId) => {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId
            ? { ...b, status: 'Cancelled' }
            : b
        )
      );

      addToast(`Booking ${bookingId} marked as cancelled.`, 'info');
    },
    [addToast]
  );

  return (
    <TravelContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        favorites,
        toggleFavorite,
        trips,
        setTrips,
        bookings,
        cancelBooking,
        currentItinerary,
        createItinerary,
        saveItineraryToTrips,
        checkoutItem,
        startCheckout,
        lastBooking,
        completeBooking,
        toasts,
        addToast,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const ctx = useContext(TravelContext);

  if (!ctx) {
    throw new Error('useTravel must be used inside TravelProvider');
  }

  return ctx;
}
