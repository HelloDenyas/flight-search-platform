import type { FlightSearchQuery } from "@/features/search/types";
import { mockFlights } from "@/mocks/flights/flights.mock";
import type { Flight } from "@/types";

export type SearchFlights = (query: FlightSearchQuery) => Promise<Flight[]>;

function getFallbackFlights(origin: string, destination: string) {
  return mockFlights.filter((flight) => {
    return (
      flight.origin.toUpperCase() === origin &&
      flight.destination.toUpperCase() === destination
    );
  });
}

export const searchFlights: SearchFlights = async (query) => {
  const origin = query.origin.trim().toUpperCase();
  const destination = query.destination.trim().toUpperCase();

  if (!origin || !destination) {
    return [];
  }

  try {
    const response = await fetch("/api/flights", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        origin,
        destination,
        departureDate: query.departureDate,
        passengers: query.passengers,
      }),
    });

    if (!response.ok) {
      throw new Error("Flight API request failed.");
    }

    return (await response.json()) as Flight[];
  } catch (error) {
    console.error("Unable to search Duffel flights.", error);
    return getFallbackFlights(origin, destination);
  }
};
