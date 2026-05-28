import type { FlightFilters } from "@/features/filters/types";
import type { Flight } from "@/types";

export function filterFlights(
  flights: Flight[],
  filters: FlightFilters,
): Flight[] {
  const filteredFlights = flights.filter((flight) => {
    // The default price range { min: 0, max: 0 } means no price filter.
    const matchesPrice =
      filters.priceRange.max <= 0 ||
      (flight.price >= filters.priceRange.min &&
        flight.price <= filters.priceRange.max);
    const matchesAirline =
      filters.airlines.length === 0 ||
      filters.airlines.includes(flight.airline);
    const matchesStops =
      filters.stops.length === 0 ||
      filters.stops.some((stops) =>
        stops === 2 ? flight.stops >= 2 : flight.stops === stops,
      );
    const matchesDuration =
      filters.maxDurationMinutes === null ||
      flight.durationMinutes <= filters.maxDurationMinutes;

    return (
      matchesPrice && matchesAirline && matchesStops && matchesDuration
    );
  });

  return [...filteredFlights].sort((firstFlight, secondFlight) => {
    if (filters.sortBy === "duration") {
      return firstFlight.durationMinutes - secondFlight.durationMinutes;
    }

    if (filters.sortBy === "departure") {
      return (
        new Date(firstFlight.departureTime).getTime() -
        new Date(secondFlight.departureTime).getTime()
      );
    }

    return firstFlight.price - secondFlight.price;
  });
}
