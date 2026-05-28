"use client";

import type { KeyboardEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";

import {
  formatPlaceSuggestion,
  useAirportSearch,
} from "@/features/search/hooks/useAirportSearch";
import type { PlaceSuggestion } from "@/app/api/places/route";

export type AirportInputProps = {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  onChange: (iataCode: string) => void;
};

export function AirportInput({
  id,
  label,
  value,
  placeholder,
  required = false,
  onChange,
}: AirportInputProps) {
  const listboxId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(value);
  const {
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
  } = useAirportSearch();

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        close();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [close]);

  const selectPlace = (place: PlaceSuggestion) => {
    setDisplayValue(formatPlaceSuggestion(place));
    onChange(place.iataCode);
    clear();
  };

  const handleInputChange = (nextValue: string) => {
    setDisplayValue(nextValue);
    setQuery(nextValue);

    if (value) {
      onChange("");
    }

    if (!nextValue.trim()) {
      onChange("");
      clear();
    }
  };

  const handleInputClick = () => {
    if (!value) {
      return;
    }

    setDisplayValue("");
    onChange("");
    clear();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((currentIndex) =>
        results.length === 0 ? -1 : (currentIndex + 1) % results.length,
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((currentIndex) =>
        results.length === 0
          ? -1
          : (currentIndex - 1 + results.length) % results.length,
      );
      return;
    }

    if (event.key === "Enter" && isOpen && highlightedIndex >= 0) {
      event.preventDefault();
      selectPlace(results[highlightedIndex]);
      return;
    }

    if (event.key === "Escape") {
      close();
    }
  };

  return (
    <div
      className="relative z-50 flex flex-col gap-2 md:col-span-1"
      ref={wrapperRef}
    >
      <label className="text-sm font-semibold text-purple-100" htmlFor={id}>
        {label}
      </label>
      <input
        aria-activedescendant={
          highlightedIndex >= 0 ? `${listboxId}-${highlightedIndex}` : undefined
        }
        aria-autocomplete="list"
        aria-controls={listboxId}
        aria-expanded={isOpen}
        autoComplete="off"
        className="h-11 rounded-md border border-white/20 bg-purple-950/40 px-3 text-sm text-white outline-none transition placeholder:text-purple-300 focus:border-violet-300 focus:ring-2 focus:ring-violet-400/30"
        id={id}
        placeholder={placeholder}
        required={required}
        role="combobox"
        value={displayValue}
        onChange={(event) => handleInputChange(event.target.value)}
        onClick={handleInputClick}
        onFocus={() => {
          if (query.trim()) {
            setIsOpen(true);
          }
        }}
        onKeyDown={handleKeyDown}
      />

      {isOpen ? (
        <div
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-72 overflow-y-auto rounded-md border border-violet-300/30 bg-purple-950/95 shadow-xl shadow-purple-950/50 backdrop-blur-md"
          id={listboxId}
          role="listbox"
        >
          {isLoading ? (
            <div className="px-3 py-2 text-sm font-medium text-purple-100">
              Searching...
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-2 text-sm font-medium text-purple-100">
              No airports found
            </div>
          ) : (
            results.map((place, index) => (
              <button
                aria-selected={index === highlightedIndex}
                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition ${
                  index === highlightedIndex
                    ? "bg-violet-400/20 text-white"
                    : "text-purple-100 hover:bg-white/10 hover:text-white"
                }`}
                id={`${listboxId}-${index}`}
                key={place.id}
                role="option"
                type="button"
                onMouseDown={(event) => {
                  event.preventDefault();
                  selectPlace(place);
                }}
                onMouseEnter={() => setHighlightedIndex(index)}
              >
                <span className="min-w-0">
                  <span className="block truncate font-semibold">
                    {place.name}
                  </span>
                  <span className="block truncate text-xs text-purple-200">
                    {[place.cityName, place.countryCode, place.type]
                      .filter(Boolean)
                      .join(" - ")}
                  </span>
                </span>
                <span className="shrink-0 rounded border border-violet-300/30 bg-white/10 px-2 py-1 text-xs font-bold text-violet-100">
                  {place.iataCode}
                </span>
              </button>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}
