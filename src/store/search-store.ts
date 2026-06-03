import { create } from "zustand";

import type { FlightSearchQuery } from "@/features/search/types";

export type SearchStoreState = {
  query: FlightSearchQuery;
  setOrigin: (origin: string) => void;
  setDestination: (destination: string) => void;
  setDates: (departureDate: string, returnDate: string | null) => void;
  setPassengers: (passengers: number) => void;
};

export const useSearchStore = create<SearchStoreState>((set) => ({
  query: {
    origin: "",
    destination: "",
    departureDate: "",
    returnDate: null,
    passengers: 1,
  },
  setOrigin: (origin) =>
    set((state) => ({
      query: {
        ...state.query,
        origin,
      },
    })),
  setDestination: (destination) =>
    set((state) => ({
      query: {
        ...state.query,
        destination,
      },
    })),
  setDates: (departureDate, returnDate) =>
    set((state) => ({
      query: {
        ...state.query,
        departureDate,
        returnDate,
      },
    })),
  setPassengers: (passengers) =>
    set((state) => ({
      query: {
        ...state.query,
        passengers: Math.max(1, passengers),
      },
    })),
}));
