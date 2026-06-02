"use client";

import { AppHeader } from "@/components/layout/AppHeader";
import { BookingPanel } from "@/features/booking/components/BookingPanel";
import { FlightResults } from "@/features/flights/components/FlightResults";
import { FilterPanel } from "@/features/filters/components/FilterPanel";
import { useFilteredFlights } from "@/features/filters/hooks/useFilteredFlights";
import { SearchForm } from "@/features/search/components/SearchForm";
import { useAnywhereSearch } from "@/features/search/hooks/useAnywhereSearch";
import { useSearch } from "@/features/search/hooks/useSearch";

export default function Home() {
  const search = useSearch();
  const anywhereSearch = useAnywhereSearch();
  const activeFlights = anywhereSearch.isAnywhereMode
    ? anywhereSearch.results
    : search.results;
  const filteredFlights = useFilteredFlights(activeFlights);
  const isLoading = anywhereSearch.isAnywhereMode
    ? anywhereSearch.isLoading
    : search.isLoading;
  const error = anywhereSearch.isAnywhereMode ? anywhereSearch.error : search.error;
  const hasSearched = anywhereSearch.isAnywhereMode
    ? anywhereSearch.hasSearched
    : search.hasSearched;

  return (
    <main className="min-h-screen px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <AppHeader />

        <SearchForm search={search} anywhereSearch={anywhereSearch} />

        <FilterPanel disabled={!hasSearched || isLoading} />

        <FlightResults
          flights={filteredFlights}
          isLoading={isLoading}
          error={error}
          hasSearched={hasSearched}
          isAnywhereMode={anywhereSearch.isAnywhereMode}
          anywhereOriginCityName={anywhereSearch.originCityName}
        />
      </div>
      <BookingPanel />
    </main>
  );
}
