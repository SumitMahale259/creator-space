
import { createDemoBookings } from '../data/bookingData';

const STORAGE_KEY = 'creator_dashboard_bookings';

const STORAGE_DURATION = 30 * 60 * 1000; // 30 minutes

// Get booking data from localStorage
export const getBookings = () => {
  try {
    const savedBookings = localStorage.getItem(STORAGE_KEY);

    if (savedBookings) {
      const parsedData = JSON.parse(savedBookings);

      // Check whether stored data has expired
      if (Date.now() < parsedData.expiresAt) {
        return parsedData.bookings;
      }

      // Remove expired data
      localStorage.removeItem(STORAGE_KEY);
    }

    // Create fresh demo data
    const demoBookings = createDemoBookings();

    const initialData = {
      requests: demoBookings.requests || [],
      upcoming: demoBookings.upcoming || [],
      past: demoBookings.past || [],
    };

    saveBookings(initialData);

    return initialData;

  } catch (error) {
    console.error('Error loading bookings:', error);

    return {
      requests: [],
      upcoming: [],
      past: [],
    };
  }
};

// Save booking data with 30-minute expiry
export const saveBookings = (bookings) => {
  try {
    const dataToStore = {
      bookings,
      expiresAt: Date.now() + STORAGE_DURATION,
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(dataToStore)
    );

  } catch (error) {
    console.error('Error saving bookings:', error);
  }
};

// Clear all booking data
export const clearBookings = () => {
  localStorage.removeItem(STORAGE_KEY);
};
