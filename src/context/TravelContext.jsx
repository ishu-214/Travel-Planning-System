
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react';

import { INITIAL_TRIPS, INITIAL_BOOKINGS, HOTELS } from '../services/mockData';
import { generateAIItinerary } from '../services/aiPlanner';

const TravelContext = createContext(null);

// Generate a stable unique ID from email
const getUserId = (email) => {
  const normalizedEmail = email.trim().toLowerCase();

  if (normalizedEmail === 'admin@travelai.app') {
    return 'USR-2041';
  }

  let hash = 0;

  for (let i = 0; i < normalizedEmail.length; i++) {
    hash = (hash * 31 + normalizedEmail.charCodeAt(i)) >>> 0;
  }

  return `USR-${hash}`;
};

// User-specific storage key
const getUserStorageKey = (userId) => `travelData_${userId}`;

const getUserData = (userId) => {
  try {
    const savedData = localStorage.getItem(getUserStorageKey(userId));

    if (savedData) {
      return JSON.parse(savedData);
    }
  } catch (error) {
    console.error('Error loading user data:', error);
  }

  return {
    favorites: [],
    trips: [],
    bookings: [],
    lastBooking: null,
  };
};

export function TravelProvider({ children }) {
  const [user, setUser] = useState(null);

  // These states will be loaded separately for each user
  const [favorites, setFavorites] = useState([]);
  const [trips, setTrips] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [lastBooking, setLastBooking] = useState(null);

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

  const [toasts, setToasts] = useState([]);

  // Toast notification
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();

    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3200);
  }, []);

  // Load this user's saved data
  const loadUserData = useCallback((userId) => {
    const data = getUserData(userId);

    setFavorites(data.favorites || []);
    setTrips(data.trips || []);
    setBookings(data.bookings || []);
    setLastBooking(data.lastBooking || null);
  }, []);

  // Save data separately for the logged-in user
  useEffect(() => {
    if (!user) return;

    const userData = {
      favorites,
      trips,
      bookings,
      lastBooking,
    };

    localStorage.setItem(
      getUserStorageKey(user.id),
      JSON.stringify(userData)
    );
  }, [user, favorites, trips, bookings, lastBooking]);

  // Login - allow only registered accounts
  const login = useCallback(
    (email, password) => {
      const normalizedEmail = email.trim().toLowerCase();

      let registeredUsers = [];

      try {
        registeredUsers = JSON.parse(
          localStorage.getItem('travelRegisteredUsers') || '[]'
        );
      } catch {
        registeredUsers = [];
      }

      const existingUser = registeredUsers.find(
        (account) => account.email === normalizedEmail
      );

      if (!existingUser) {
        return {
          success: false,
          message: 'Account not found. Please create an account first.',
        };
      }

      if (existingUser.password !== password) {
        return {
          success: false,
          message: 'Incorrect password. Please try again.',
        };
      }

      const nextUser = {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role,
        memberSince: existingUser.memberSince,
        tier: existingUser.tier,
      };

      loadUserData(nextUser.id);

      setUser(nextUser);
      localStorage.setItem('user', JSON.stringify(nextUser));

      addToast(`Welcome back, ${nextUser.name}!`, 'success');

      return {
        success: true,
        user: nextUser,
      };
    },
    [addToast, loadUserData]
  );


  // Register - create a new account
  const register = useCallback(
    (name, email, password) => {
      const normalizedEmail = email.trim().toLowerCase();

      let registeredUsers = [];

      try {
        registeredUsers = JSON.parse(
          localStorage.getItem('travelRegisteredUsers') || '[]'
        );
      } catch {
        registeredUsers = [];
      }

      const alreadyExists = registeredUsers.some(
        (account) => account.email === normalizedEmail
      );

      if (alreadyExists) {
        return {
          success: false,
          message: 'This email is already registered. Please sign in.',
        };
      }

      const isAdmin = normalizedEmail === 'admin@travelai.app';

      const nextUser = {
        id: getUserId(normalizedEmail),
        name: name.trim(),
        email: normalizedEmail,
        password,
        role: isAdmin ? 'Admin' : 'Traveler',
        memberSince: 'December 2026',
        tier: isAdmin ? 'Platform Admin' : 'Explorer',
      };

      registeredUsers.push(nextUser);

      localStorage.setItem(
        'travelRegisteredUsers',
        JSON.stringify(registeredUsers)
      );

      const safeUser = {
        id: nextUser.id,
        name: nextUser.name,
        email: nextUser.email,
        role: nextUser.role,
        memberSince: nextUser.memberSince,
        tier: nextUser.tier,
      };

      loadUserData(safeUser.id);

      setUser(safeUser);
      localStorage.setItem('user', JSON.stringify(safeUser));

      addToast(`Account created! Welcome to TravelAI, ${name}.`, 'success');

      return {
        success: true,
        user: safeUser,
      };
    },
    [addToast, loadUserData]
  );


  // Logout
  const logout = useCallback(() => {
    setUser(null);

    setFavorites([]);
    setTrips([]);
    setBookings([]);
    setLastBooking(null);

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
          ? prev.filter((item) => item !== id)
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

  // Save itinerary to the current user's trips
  const saveItineraryToTrips = useCallback(
    (itinerary) => {
      if (!user) {
        addToast('Please login to save your trip.', 'error');
        return null;
      }

      const newTrip = {
        id: `trip-${Date.now()}`,
        userId: user.id,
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
    [user, addToast]
  );

  // Start Checkout
  const startCheckout = useCallback((item) => {
    setCheckoutItem(item);
  }, []);

  // Complete Booking
  const completeBooking = useCallback(
    (guestDetails, totalAmount) => {
      if (!user) {
        addToast('Please login to complete booking.', 'error');
        return null;
      }

      const bookingId = `BK-${user.id}-${Date.now()}`;

      const booking = {
        id: bookingId,
        userId: user.id,
        itemType: checkoutItem.itemType,
        title: checkoutItem.title,
        location: checkoutItem.location,
        dateRange: checkoutItem.dateRange,
        guests: checkoutItem.guests,
        total: Number(totalAmount),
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
    [user, checkoutItem, addToast]
  );

  // Cancel Booking - only current user's booking
  const cancelBooking = useCallback(
    (bookingId) => {
      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === bookingId && booking.userId === user?.id
            ? { ...booking, status: 'Cancelled' }
            : booking
        )
      );

      addToast(`Booking ${bookingId} marked as cancelled.`, 'info');
    },
    [user, addToast]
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
