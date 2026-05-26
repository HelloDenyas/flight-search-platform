import type { FlightSearchQuery } from "@/features/search/types";
import { mockFlights } from "@/mocks/flights/flights.mock";
import type { Flight } from "@/types";

export type SearchFlights = (query: FlightSearchQuery) => Promise<Flight[]>;

export const searchFlights: SearchFlights = async (query) => {
  const origin = query.origin.trim().toUpperCase();
  const destination = query.destination.trim().toUpperCase();

  if (!origin || !destination) {
    return [];
  }

  return mockFlights.filter((flight) => {
    return (
      flight.origin.toUpperCase() === origin &&
      flight.destination.toUpperCase() === destination
    );
  });
};
