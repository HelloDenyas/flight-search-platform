"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { PlaceSuggestion } from "@/app/api/places/route";

export function formatPlaceSuggestion(place: PlaceSuggestion) {
  const location =
    place.cityName && place.cityName !== place.name
      ? `${place.cityName}, ${place.countryCode}`
      : place.countryCode;

  return `${place.name} (${place.iataCode}) - ${location}`;
}

export function useAirportSearch() {
  const requestIdRef = useRef(0);
  const [query, setQueryValue] = useState("");
  const [results, setResults] = useState<PlaceSuggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  useEffect(() => {
    const trimmedQuery = query.trim();
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    if (!trimmedQuery) {
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(async () => {
      setIsLoading(true);

      try {
        const response = await fetch(
          `/api/places?query=${encodeURIComponent(trimmedQuery)}`,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Airport search failed.");
        }

        const places = (await response.json()) as PlaceSuggestion[];

        if (requestIdRef.current !== requestId) {
          return;
        }

        setResults(places);
        setIsOpen(true);
        setHighlightedIndex(places.length > 0 ? 0 : -1);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        console.error("[airport search] Search failed", error);
        setResults([]);
        setIsOpen(true);
        setHighlightedIndex(-1);
      } finally {
        if (requestIdRef.current === requestId) {
          setIsLoading(false);
        }
      }
    }, 300);

    return () => {
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, [query]);

  const close = useCallback(() => {
    setIsOpen(false);
    setHighlightedIndex(-1);
  }, []);

  const clear = useCallback(() => {
    setQueryValue("");
    setResults([]);
    close();
  }, [close]);

  const setQuery = useCallback(
    (nextQuery: string) => {
      setQueryValue(nextQuery);

      if (!nextQuery.trim()) {
        setIsLoading(false);
        clear();
      }
    },
    [clear],
  );

  return {
    query,
    setQuery,
    results,
    isOpen,
    setIsOpen,
    isLoading,
    highlightedIndex,
    setHighlightedIndex,
    close,
    clear,
  };
}
