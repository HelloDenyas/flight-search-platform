"use client";

import { AppHeader } from "@/components/layout/AppHeader";
import { FlightResults } from "@/features/flights/components/FlightResults";
import { FilterPanel } from "@/features/filters/components/FilterPanel";
import { useFilteredFlights } from "@/features/filters/hooks/useFilteredFlights";
import { SearchForm } from "@/features/search/components/SearchForm";
import { useSearch } from "@/features/search/hooks/useSearch";

export default function Home() {
  const search = useSearch();
  const filteredFlights = useFilteredFlights(search.results);

  return (
    <main className="min-h-screen px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <AppHeader />

        <SearchForm search={search} />

        <FilterPanel disabled={!search.hasSearched || search.isLoading} />

        <FlightResults
          flights={filteredFlights}
          isLoading={search.isLoading}
          error={search.error}
          hasSearched={search.hasSearched}
        />
      </div>
    </main>
  );
}
