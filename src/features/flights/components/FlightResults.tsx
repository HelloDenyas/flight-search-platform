import { FlightCard } from "@/features/flights/components/FlightCard";
import { useSavedFlightsStore } from "@/store/saved-flights-store";
import type { Flight } from "@/types";

export type FlightResultsProps = {
  flights: Flight[];
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
  isAnywhereMode?: boolean;
  anywhereOriginCityName?: string | null;
};

export function FlightResults({
  flights,
  isLoading,
  error,
  hasSearched,
  isAnywhereMode = false,
  anywhereOriginCityName,
}: FlightResultsProps) {
  const { saveFlight, unsaveFlight, isFlightSaved } = useSavedFlightsStore();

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
        className="rounded-lg border border-violet-300/35 bg-violet-400/15 p-6 text-sm font-medium text-violet-100 shadow-xl shadow-purple-950/40 backdrop-blur-md"
        aria-live="polite"
      >
        {isAnywhereMode ? "Finding cheapest flights..." : "Searching flights..."}
      </section>
    );
  }

  if (error) {
    return (
      <section
        className="rounded-lg border border-red-300/35 bg-red-500/15 p-6 text-sm font-medium text-red-100 shadow-xl shadow-purple-950/40 backdrop-blur-md"
        aria-live="polite"
      >
        {error}
      </section>
    );
  }

  if (!hasSearched) {
    return (
      <section
        className="rounded-lg border border-dashed border-purple-300/50 bg-white/10 p-6 text-sm font-medium text-purple-100 shadow-xl shadow-purple-950/40 backdrop-blur-md"
        aria-live="polite"
      >
        Enter a route and date to see matching flights.
      </section>
    );
  }

  if (flights.length === 0) {
    return (
      <section
        className="rounded-lg border border-dashed border-purple-300/50 bg-white/10 p-6 text-sm font-medium text-purple-100 shadow-xl shadow-purple-950/40 backdrop-blur-md"
        aria-live="polite"
      >
        No flights found.
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-3" aria-live="polite">
      <div className="flex items-center justify-between gap-4 rounded-lg border border-white/25 bg-white/15 px-4 py-3 shadow-xl shadow-purple-950/40 backdrop-blur-md">
        <div>
          <h2 className="text-lg font-semibold text-white">
            {isAnywhereMode
              ? `Cheapest flights from ${anywhereOriginCityName ?? "your origin"}`
              : "Flight results"}
          </h2>
          {isAnywhereMode ? (
            <p className="text-sm font-medium text-purple-200">
              Sorted by lowest price
            </p>
          ) : null}
        </div>
        <p className="text-sm font-medium text-purple-200">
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
