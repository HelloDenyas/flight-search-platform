import type { FlightSearchQuery } from "@/features/search/types";
import { mockFlights } from "@/mocks/flights/flights.mock";
import type { Flight } from "@/types";

export type SearchFlights = (query: FlightSearchQuery) => Promise<Flight[]>;

export const searchFlights: SearchFlights = async (query) => {
  const origin = query.origin.trim().toUpperCase();
  const destination = query.destination.trim().toUpperCase();
  const departureDate = query.departureDate.trim();

  if (!origin || !destination) {
    return [];
  }

  return mockFlights.filter((flight) => {
    const flightDepartureDate = flight.departureTime.slice(0, 10);
    const matchesRoute =
      flight.origin.toUpperCase() === origin &&
      flight.destination.toUpperCase() === destination;
    const matchesDate =
      !departureDate || flightDepartureDate === departureDate;

    return matchesRoute && matchesDate;
  });
};
