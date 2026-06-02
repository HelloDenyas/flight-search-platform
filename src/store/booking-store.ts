import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { BookedFlight } from "@/features/booking/types";
import type { Flight } from "@/types";

export type BookingStoreState = {
  selectedFlight: Flight | null;
  bookedFlights: BookedFlight[];
  status: "idle" | "open" | "confirmed";
  openBooking: (flight: Flight) => void;
  closeBooking: () => void;
  addBookedFlight: (bookedFlight: BookedFlight) => void;
  removeBookedFlight: (reference: string) => void;
  setBookingConfirmed: () => void;
};

export const useBookingStore = create<BookingStoreState>()(
  persist(
    (set) => ({
      selectedFlight: null,
      bookedFlights: [],
      status: "idle",
      openBooking: (flight) =>
        set({
          selectedFlight: flight,
          status: "open",
        }),
      closeBooking: () =>
        set({
          selectedFlight: null,
          status: "idle",
        }),
      addBookedFlight: (bookedFlight) =>
        set((state) => {
          const alreadyBooked = state.bookedFlights.some(
            (item) =>
              item.userId === bookedFlight.userId &&
              item.flight.id === bookedFlight.flight.id,
          );

          if (alreadyBooked) {
            return state;
          }

          return {
            bookedFlights: [bookedFlight, ...state.bookedFlights],
          };
        }),
      removeBookedFlight: (reference) =>
        set((state) => ({
          bookedFlights: state.bookedFlights.filter(
            (bookedFlight) => bookedFlight.reference !== reference,
          ),
        })),
      setBookingConfirmed: () =>
        set({
          status: "confirmed",
        }),
    }),
    {
      name: "flight-search-platform:bookings",
      partialize: (state) => ({
        bookedFlights: state.bookedFlights,
      }),
    },
  ),
);
