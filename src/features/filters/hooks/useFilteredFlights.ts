"use client";

import { useMemo } from "react";

import { filterFlights } from "@/lib/filter-flights";
import { useFiltersStore } from "@/store/filters-store";
import type { Flight } from "@/types";

export function useFilteredFlights(flights: Flight[]) {
  const filters = useFiltersStore((state) => state.filters);

  return useMemo(
    () => filterFlights(flights, filters),
    [flights, filters],
  );
}
