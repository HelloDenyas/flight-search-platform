"use client";

import type { FormEvent } from "react";

import { AirportInput } from "@/features/search/components/AirportInput";
import { PassengerCounter } from "@/features/search/components/PassengerCounter";
import { SearchDateInput } from "@/features/search/components/SearchDateInput";
import type { UseAnywhereSearchReturn } from "@/features/search/hooks/useAnywhereSearch";
import type { UseSearchReturn } from "@/features/search/hooks/useSearch";
import { getCityNameForIataCode } from "@/lib/popular-destinations";
import type { PlaceSuggestion } from "@/app/api/places/route";

type ResolvedAirportInput = {
  iataCode: string;
  cityName: string;
};

async function resolveAirportInput(input: string): Promise<ResolvedAirportInput> {
  const trimmedInput = input.trim();
  const uppercaseInput = trimmedInput.toUpperCase();

  if (/^[A-Z]{3}$/.test(uppercaseInput)) {
    return {
      iataCode: uppercaseInput,
      cityName: getCityNameForIataCode(uppercaseInput),
    };
  }

  const response = await fetch(
    `/api/places?query=${encodeURIComponent(trimmedInput)}`,
  );

  if (!response.ok) {
    return {
      iataCode: uppercaseInput,
      cityName: getCityNameForIataCode(uppercaseInput),
    };
  }

  const places = (await response.json()) as PlaceSuggestion[];
  const firstPlace = places[0];

  if (!firstPlace) {
    return {
      iataCode: uppercaseInput,
      cityName: getCityNameForIataCode(uppercaseInput),
    };
  }

  return {
    iataCode: firstPlace.iataCode,
    cityName: firstPlace.cityName ?? firstPlace.name,
  };
}

export type SearchFormProps = {
  search: UseSearchReturn;
  anywhereSearch: UseAnywhereSearchReturn;
  onSearchComplete?: () => void;
};

export function SearchForm({
  search,
  anywhereSearch,
  onSearchComplete,
}: SearchFormProps) {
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
      const origin = await resolveAirportInput(query.origin);

      if (!query.destination.trim()) {
        await anywhereSearch.search(
          origin.iataCode,
          origin.cityName,
          query.departureDate,
          query.passengers,
        );
        setOrigin(origin.iataCode);
        onSearchComplete?.();
        return;
      }

      const destination = await resolveAirportInput(query.destination);
      anywhereSearch.reset();
      await submitSearch({
        ...query,
        origin: origin.iataCode,
        destination: destination.iataCode,
      });
      setOrigin(origin.iataCode);
      setDestination(destination.iataCode);
      onSearchComplete?.();
    } catch {
      return;
    }
  };

  return (
    <form
      className="relative z-50 grid gap-4 rounded-lg border border-white/20 bg-white/10 p-5 shadow-xl shadow-purple-950/30 backdrop-blur-md md:grid-cols-6"
      onSubmit={handleSubmit}
    >
      <AirportInput
        id="origin"
        label="From"
        placeholder="City or airport"
        required
        value={query.origin}
        onChange={setOrigin}
      />

      <AirportInput
        id="destination"
        label="To"
        placeholder="City or airport"
        value={query.destination}
        onChange={setDestination}
      />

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
          className="h-11 rounded-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 text-sm font-semibold text-white transition hover:brightness-110 hover:shadow-lg hover:shadow-violet-500/30 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isLoading || anywhereSearch.isLoading}
        >
          {anywhereSearch.isLoading
            ? "Finding cheapest..."
            : isLoading
              ? "Searching..."
              : "Search"}
        </button>
      </div>
    </form>
  );
}
