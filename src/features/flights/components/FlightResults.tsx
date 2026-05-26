import { FlightCard } from "@/features/flights/components/FlightCard";
import { useSavedFlightsStore } from "@/store/saved-flights-store";
import type { Flight } from "@/types";

export type FlightResultsProps = {
  flights: Flight[];
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
};

export function FlightResults({
  flights,
  isLoading,
  error,
  hasSearched,
}: FlightResultsProps) {
  const saveFlight = useSavedFlightsStore((state) => state.saveFlight);
  const unsaveFlight = useSavedFlightsStore((state) => state.unsaveFlight);
  const isFlightSaved = useSavedFlightsStore((state) => state.isFlightSaved);

  const handleToggleSaved = (flight: Flight) => {
    if (isFlightSaved(flight.id)) {
      unsaveFlight(flight.id);
      return;
    }

    saveFlight(flight);
  };

  if (isLoading) {
    return (
      <section
        className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm"
        aria-live="polite"
      >
        Searching flights...
      </section>
    );
  }

  if (error) {
    return (
      <section
        className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-700"
        aria-live="polite"
      >
        {error}
      </section>
    );
  }

  if (!hasSearched) {
    return (
      <section
        className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm"
        aria-live="polite"
      >
        Enter a route and date to see matching flights.
      </section>
    );
  }

  if (flights.length === 0) {
    return (
      <section
        className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm"
        aria-live="polite"
      >
        No flights found.
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-3" aria-live="polite">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-slate-950">
          Flight results
        </h2>
        <p className="text-sm text-slate-600">
          {flights.length} {flights.length === 1 ? "flight" : "flights"} found
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {flights.map((flight) => (
          <FlightCard
            key={flight.id}
            flight={flight}
            isSaved={isFlightSaved(flight.id)}
            onToggleSaved={handleToggleSaved}
          />
        ))}
      </div>
    </section>
  );
}
