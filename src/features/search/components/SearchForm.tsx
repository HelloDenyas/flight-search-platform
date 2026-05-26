"use client";

import type { FormEvent } from "react";

import { PassengerCounter } from "@/features/search/components/PassengerCounter";
import { SearchDateInput } from "@/features/search/components/SearchDateInput";
import type { UseSearchReturn } from "@/features/search/hooks/useSearch";

export type SearchFormProps = {
  search: UseSearchReturn;
  onSearchComplete?: () => void;
};

export function SearchForm({ search, onSearchComplete }: SearchFormProps) {
  const {
    query,
    isLoading,
    setOrigin,
    setDestination,
    setDates,
    setPassengers,
    search: submitSearch,
  } = search;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await submitSearch();
      onSearchComplete?.();
    } catch {
      return;
    }
  };

  return (
    <form
      className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm ring-1 ring-slate-100 md:grid-cols-6"
      onSubmit={handleSubmit}
    >
      <label className="flex flex-col gap-2 md:col-span-1" htmlFor="origin">
        <span className="text-sm font-semibold text-slate-900">From</span>
        <input
          id="origin"
          className="h-11 rounded-md border border-gray-300 px-3 text-sm uppercase text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          placeholder="VNO"
          value={query.origin}
          required
          onChange={(event) => setOrigin(event.target.value)}
        />
      </label>

      <label
        className="flex flex-col gap-2 md:col-span-1"
        htmlFor="destination"
      >
        <span className="text-sm font-semibold text-slate-900">To</span>
        <input
          id="destination"
          className="h-11 rounded-md border border-gray-300 px-3 text-sm uppercase text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          placeholder="LHR"
          value={query.destination}
          required
          onChange={(event) => setDestination(event.target.value)}
        />
      </label>

      <SearchDateInput
        id="departure-date"
        label="Departure"
        value={query.departureDate}
        required
        onChange={(departureDate) =>
          setDates(departureDate, query.returnDate)
        }
      />

      <SearchDateInput
        id="return-date"
        label="Return"
        value={query.returnDate ?? ""}
        min={query.departureDate || undefined}
        onChange={(returnDate) =>
          setDates(query.departureDate, returnDate || null)
        }
      />

      <PassengerCounter value={query.passengers} onChange={setPassengers} />

      <div className="flex flex-col justify-end gap-2">
        <button
          type="submit"
          className="h-11 rounded-md bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          disabled={isLoading}
        >
          {isLoading ? "Searching..." : "Search"}
        </button>
      </div>
    </form>
  );
}
