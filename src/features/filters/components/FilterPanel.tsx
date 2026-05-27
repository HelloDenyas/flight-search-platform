"use client";

import { useFiltersStore } from "@/store/filters-store";

export type FilterPanelProps = {
  disabled?: boolean;
};

const airlineOptions = [
  "Skyways",
  "Baltic Air",
  "Nordic Connect",
  "EuroJet",
];

const stopOptions = [
  { label: "Direct", value: 0 },
  { label: "1 stop", value: 1 },
  { label: "2+ stops", value: 2 },
];

export function FilterPanel({ disabled = false }: FilterPanelProps) {
  const {
    filters,
    setPriceRange,
    toggleAirline,
    toggleStops,
    setMaxDurationMinutes,
    resetFilters,
  } = useFiltersStore();

  return (
    <aside className="rounded-lg border border-white/25 bg-white/15 p-5 shadow-xl shadow-purple-950/40 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-white">Filters</h2>
        <button
          type="button"
          className="rounded-md border border-purple-300/30 bg-white/5 px-3 py-1.5 text-sm font-medium text-purple-100 transition hover:border-violet-300/60 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={disabled}
          onClick={resetFilters}
        >
          Reset
        </button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-4">
        <fieldset className="flex flex-col gap-3 rounded-lg border border-white/15 bg-white/10 p-3 disabled:opacity-55" disabled={disabled}>
          <legend className="px-1 text-sm font-semibold text-white">
            Price
          </legend>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-purple-100">
              Min
              <input
                type="number"
                min="0"
                className="h-10 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white shadow-inner shadow-purple-950/30 outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40 disabled:bg-purple-950/30"
                value={filters.priceRange.min}
                onChange={(event) =>
                  setPriceRange({
                    ...filters.priceRange,
                    min: Number(event.target.value),
                  })
                }
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-purple-100">
              Max
              <input
                type="number"
                min="0"
                className="h-10 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white shadow-inner shadow-purple-950/30 outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40 disabled:bg-purple-950/30"
                value={filters.priceRange.max}
                onChange={(event) =>
                  setPriceRange({
                    ...filters.priceRange,
                    max: Number(event.target.value),
                  })
                }
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 rounded-lg border border-white/15 bg-white/10 p-3 disabled:opacity-55" disabled={disabled}>
          <legend className="px-1 text-sm font-semibold text-white">
            Airlines
          </legend>
          <div className="flex flex-col gap-2.5">
            {airlineOptions.map((airline) => (
              <label
                className="flex items-center gap-2 text-sm font-medium text-purple-100"
                key={airline}
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-violet-200/50 bg-purple-950/60 accent-violet-400"
                  checked={filters.airlines.includes(airline)}
                  onChange={() => toggleAirline(airline)}
                />
                {airline}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 rounded-lg border border-white/15 bg-white/10 p-3 disabled:opacity-55" disabled={disabled}>
          <legend className="px-1 text-sm font-semibold text-white">
            Stops
          </legend>
          <div className="flex flex-col gap-2.5">
            {stopOptions.map((option) => (
              <label
                className="flex items-center gap-2 text-sm font-medium text-purple-100"
                key={option.value}
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-violet-200/50 bg-purple-950/60 accent-violet-400"
                  checked={filters.stops.includes(option.value)}
                  onChange={() => toggleStops(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 rounded-lg border border-white/15 bg-white/10 p-3 disabled:opacity-55" disabled={disabled}>
          <legend className="px-1 text-sm font-semibold text-white">
            Duration
          </legend>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-purple-100">
            Max minutes
            <input
              type="number"
              min="0"
              className="h-10 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white shadow-inner shadow-purple-950/30 outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40 disabled:bg-purple-950/30"
              value={filters.maxDurationMinutes ?? ""}
              onChange={(event) =>
                setMaxDurationMinutes(
                  event.target.value ? Number(event.target.value) : null,
                )
              }
            />
          </label>
        </fieldset>
      </div>
    </aside>
  );
}
