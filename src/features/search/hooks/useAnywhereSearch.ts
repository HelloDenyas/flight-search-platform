"use client";

import { useState } from "react";

import { searchFlightsToAnywhere } from "@/services/flights/flight-service";
import type { Flight } from "@/types";

export function useAnywhereSearch() {
  const [results, setResults] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isAnywhereMode, setIsAnywhereMode] = useState(false);
  const [originCityName, setOriginCityName] = useState<string | null>(null);

  const reset = () => {
    setResults([]);
    setError(null);
    setHasSearched(false);
    setIsAnywhereMode(false);
    setOriginCityName(null);
  };

  const search = async (
    origin: string,
    originDisplayName: string,
    departureDate: string,
    passengers: number,
  ) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setIsAnywhereMode(true);
    setOriginCityName(originDisplayName);

    try {
      const flights = await searchFlightsToAnywhere(
        origin,
        departureDate,
        passengers,
      );
      setResults(flights);
    } catch (searchError) {
      setError("Unable to search cheapest flights. Please try again.");
      throw searchError;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    results,
    isLoading,
    error,
    hasSearched,
    isAnywhereMode,
    originCityName,
    reset,
    search,
  };
}

export type UseAnywhereSearchReturn = ReturnType<typeof useAnywhereSearch>;
