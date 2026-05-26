"use client";

import { FlightCard } from "@/features/flights/components/FlightCard";
import { useSavedFlightsStore } from "@/store/saved-flights-store";
import type { Flight } from "@/types";

export type SavedFlightsListProps = {
  title?: string;
};

export function SavedFlightsList({
  title = "Saved flights",
}: SavedFlightsListProps) {
  const savedFlights = useSavedFlightsStore((state) => state.savedFlights);
  const unsaveFlight = useSavedFlightsStore((state) => state.unsaveFlight);

  const handleToggleSaved = (flight: Flight) => {
    unsaveFlight(flight.id);
  };

  return (
    <section className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50 p-5 shadow-sm ring-1 ring-slate-100">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
        <p className="text-sm font-medium text-slate-600">
          {savedFlights.length}{" "}
          {savedFlights.length === 1 ? "flight" : "flights"} saved
        </p>
      </div>

      {savedFlights.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-sm font-medium text-slate-600 shadow-sm">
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
