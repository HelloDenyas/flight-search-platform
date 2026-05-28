import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { SavedFlight } from "@/features/saved-flights/types";

export type SavedFlightsStoreState = {
  savedFlights: SavedFlight[];
  userId: string | null;
  setUserId: (userId: string | null) => void;
  clearSavedFlights: () => void;
  fetchSavedFlights: (userId: string) => Promise<void>;
  saveFlight: (flight: SavedFlight) => void;
  unsaveFlight: (flightId: string) => void;
  isFlightSaved: (flightId: string) => boolean;
};

async function persistSavedFlight(userId: string, flight: SavedFlight) {
  const response = await fetch("/api/saved-flights", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...flight,
      userId,
    }),
  });

  if (!response.ok) {
    throw new Error("Unable to save flight.");
  }
}

async function deleteSavedFlight(userId: string, flightId: string) {
  const response = await fetch("/api/saved-flights", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId,
      flightId,
    }),
  });

  if (!response.ok) {
    throw new Error("Unable to delete saved flight.");
  }
}

export const useSavedFlightsStore = create<SavedFlightsStoreState>()(
  persist(
    (set, get) => ({
      savedFlights: [],
      userId: null,
      setUserId: (userId) => set({ userId }),
      clearSavedFlights: () => set({ savedFlights: [], userId: null }),
      fetchSavedFlights: async (userId) => {
        const response = await fetch(
          `/api/saved-flights?userId=${encodeURIComponent(userId)}`,
        );

        if (!response.ok) {
          throw new Error("Unable to fetch saved flights.");
        }

        const savedFlights = (await response.json()) as SavedFlight[];

        if (get().userId !== userId) {
          return;
        }

        set({
          savedFlights,
          userId,
        });
      },
      saveFlight: (flight) => {
        const userId = get().userId;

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
        });

        if (userId) {
          void persistSavedFlight(userId, flight).catch((error: unknown) => {
            console.error("[saved-flights store] Save failed", error);
          });
        }
      },
      unsaveFlight: (flightId) => {
        const userId = get().userId;

        set((state) => ({
          savedFlights: state.savedFlights.filter(
            (flight) => flight.id !== flightId,
          ),
        }));

        if (userId) {
          void deleteSavedFlight(userId, flightId).catch((error: unknown) => {
            console.error("[saved-flights store] Delete failed", error);
          });
        }
      },
      isFlightSaved: (flightId) =>
        get().savedFlights.some((flight) => flight.id === flightId),
    }),
    {
      name: "flight-search-platform:saved-flights",
      version: 1,
      migrate: (persistedState, version) => {
        if (version < 1) {
          return {
            ...(persistedState as SavedFlightsStoreState),
            savedFlights: [],
            userId: null,
          };
        }

        return {
          ...(persistedState as SavedFlightsStoreState),
          userId: null,
        };
      },
      partialize: (state) => ({
        savedFlights: state.savedFlights,
      }),
    },
  ),
);
