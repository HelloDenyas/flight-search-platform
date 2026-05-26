import { create } from "zustand";

import type { SavedFlight } from "@/features/saved-flights/types";

export type SavedFlightsStoreState = {
  savedFlights: SavedFlight[];
  saveFlight: (flight: SavedFlight) => void;
  unsaveFlight: (flightId: string) => void;
  isFlightSaved: (flightId: string) => boolean;
};

export const useSavedFlightsStore = create<SavedFlightsStoreState>(
  (set, get) => ({
  savedFlights: [],
  saveFlight: (flight) =>
    set((state) => {
      const alreadySaved = state.savedFlights.some(
        (savedFlight) => savedFlight.id === flight.id,
      );

      if (alreadySaved) {
        return state;
      }

      return {
        savedFlights: [...state.savedFlights, flight],
      };
    }),
  unsaveFlight: (flightId) =>
    set((state) => ({
      savedFlights: state.savedFlights.filter(
        (flight) => flight.id !== flightId,
      ),
    })),
  isFlightSaved: (flightId) =>
    get().savedFlights.some((flight) => flight.id === flightId),
  }),
);
