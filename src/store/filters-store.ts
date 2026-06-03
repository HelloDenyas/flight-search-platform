import { create } from "zustand";

import type { FlightFilters } from "@/features/filters/types";

export type FiltersStoreState = {
  filters: FlightFilters;
  setPriceRange: (priceRange: FlightFilters["priceRange"]) => void;
  toggleAirline: (airline: string) => void;
  toggleStops: (stops: number) => void;
  setMaxDurationMinutes: (maxDurationMinutes: number | null) => void;
  setSortBy: (sortBy: FlightFilters["sortBy"]) => void;
  resetFilters: () => void;
};

function createDefaultFilters(): FlightFilters {
  return {
    priceRange: {
      min: 0,
      max: 0,
    },
    airlines: [],
    stops: [],
    maxDurationMinutes: null,
    sortBy: "price",
  };
}

export const useFiltersStore = create<FiltersStoreState>((set) => ({
  filters: createDefaultFilters(),
  setPriceRange: (priceRange) =>
    set((state) => ({
      filters: {
        ...state.filters,
        priceRange,
      },
    })),
  toggleAirline: (airline) =>
    set((state) => {
      const airlines = state.filters.airlines.includes(airline)
        ? state.filters.airlines.filter((item) => item !== airline)
        : [...state.filters.airlines, airline];

      return {
        filters: {
          ...state.filters,
          airlines,
        },
      };
    }),
  toggleStops: (stops) =>
    set((state) => {
      const nextStops = state.filters.stops.includes(stops)
        ? state.filters.stops.filter((item) => item !== stops)
        : [...state.filters.stops, stops];

      return {
        filters: {
          ...state.filters,
          stops: nextStops,
        },
      };
    }),
  setMaxDurationMinutes: (maxDurationMinutes) =>
    set((state) => ({
      filters: {
        ...state.filters,
        maxDurationMinutes,
      },
    })),
  setSortBy: (sortBy) =>
    set((state) => ({
      filters: {
        ...state.filters,
        sortBy,
      },
    })),
  resetFilters: () =>
    set({
      filters: createDefaultFilters(),
    }),
}));
