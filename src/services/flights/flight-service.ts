import type { FlightSearchQuery } from "@/features/search/types";
import { popularDestinations } from "@/lib/popular-destinations";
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

async function searchFlightsForDestination(
  origin: string,
  destination: string,
  departureDate: string,
  passengers: number,
) {
  const response = await fetch("/api/flights", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      origin,
      destination,
      departureDate,
      passengers,
    }),
  });

  if (!response.ok) {
    throw new Error("Flight API request failed.");
  }

  return (await response.json()) as Flight[];
}

export async function searchFlightsToAnywhere(
  origin: string,
  departureDate: string,
  passengers: number,
) {
  const normalizedOrigin = origin.trim().toUpperCase();

  if (!normalizedOrigin || !departureDate) {
    return [];
  }

  const destinations = popularDestinations
    .filter((destination) => destination.iataCode !== normalizedOrigin)
    .slice(0, 10);

  const settledResults = await Promise.allSettled(
    destinations.map((destination) =>
      searchFlightsForDestination(
        normalizedOrigin,
        destination.iataCode,
        departureDate,
        passengers,
      ),
    ),
  );

  const flightsById = new Map<string, Flight>();

  settledResults.forEach((result) => {
    if (result.status !== "fulfilled") {
      return;
    }

    result.value.forEach((flight) => {
      flightsById.set(flight.id, flight);
    });
  });

  return Array.from(flightsById.values()).sort(
    (firstFlight, secondFlight) => firstFlight.price - secondFlight.price,
  );
}
