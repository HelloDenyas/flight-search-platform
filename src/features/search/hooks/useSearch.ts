"use client";

import { useState } from "react";

import { searchFlights } from "@/services/flights/flight-service";
import { useFiltersStore } from "@/store/filters-store";
import { useSearchStore } from "@/store/search-store";
import type { FlightSearchQuery } from "@/features/search/types";
import type { Flight } from "@/types";

export function useSearch() {
  const {
    query,
    setOrigin,
    setDestination,
    setDates,
    setPassengers,
  } = useSearchStore();
  const resetFilters = useFiltersStore((state) => state.resetFilters);
  const [results, setResults] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const search = async (searchQuery: FlightSearchQuery = query) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    resetFilters();

    try {
      const flights = await searchFlights(searchQuery);
      setResults(flights);
    } catch (searchError) {
      setError("Unable to search flights. Please try again.");
      throw searchError;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    query,
    results,
    isLoading,
    error,
    hasSearched,
    setOrigin,
    setDestination,
    setDates,
    setPassengers,
    search,
  };
}

export type UseSearchReturn = ReturnType<typeof useSearch>;
