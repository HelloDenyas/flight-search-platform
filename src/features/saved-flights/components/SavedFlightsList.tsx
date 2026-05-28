"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect, useRef } from "react";

import { FlightCard } from "@/features/flights/components/FlightCard";
import { useSavedFlightsStore } from "@/store/saved-flights-store";
import type { Flight } from "@/types";

export type SavedFlightsListProps = {
  title?: string;
};

export function SavedFlightsList({
  title = "Saved flights",
}: SavedFlightsListProps) {
  const { isLoaded, user } = useUser();
  const lastSyncedUserIdRef = useRef<string | null>(null);
  const savedFlights = useSavedFlightsStore((state) => state.savedFlights);
  const clearSavedFlights = useSavedFlightsStore(
    (state) => state.clearSavedFlights,
  );
  const fetchSavedFlights = useSavedFlightsStore(
    (state) => state.fetchSavedFlights,
  );
  const setUserId = useSavedFlightsStore((state) => state.setUserId);
  const unsaveFlight = useSavedFlightsStore((state) => state.unsaveFlight);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    const nextUserId = user?.id ?? null;

    if (lastSyncedUserIdRef.current === nextUserId) {
      return;
    }

    lastSyncedUserIdRef.current = nextUserId;

    if (!nextUserId) {
      clearSavedFlights();
      return;
    }

    clearSavedFlights();
    setUserId(nextUserId);
    void fetchSavedFlights(nextUserId).catch((error: unknown) => {
      console.error("[saved-flights list] Fetch failed", error);
    });
  }, [
    clearSavedFlights,
    fetchSavedFlights,
    isLoaded,
    setUserId,
    user?.id,
  ]);

  const handleToggleSaved = (flight: Flight) => {
    unsaveFlight(flight.id);
  };

  return (
    <section className="flex flex-col gap-3 rounded-lg border border-white/25 bg-white/15 p-5 shadow-xl shadow-purple-950/40 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <p className="text-sm font-medium text-purple-200">
          {savedFlights.length}{" "}
          {savedFlights.length === 1 ? "flight" : "flights"} saved
        </p>
      </div>

      {savedFlights.length === 0 ? (
        <div className="rounded-lg border border-dashed border-purple-300/50 bg-white/10 p-6 text-sm font-medium text-purple-100 shadow-sm">
          Saved flights will appear here.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {savedFlights.map((flight) => (
            <FlightCard
              key={flight.id}
              flight={flight}
              isSaved
              onToggleSaved={handleToggleSaved}
            />
          ))}
        </div>
      )}
    </section>
  );
}
