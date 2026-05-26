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
    <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-950">Filters</h2>
        <button
          type="button"
          className="text-sm font-medium text-blue-700 disabled:cursor-not-allowed disabled:text-slate-400"
          disabled={disabled}
          onClick={resetFilters}
        >
          Reset
        </button>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-4">
        <fieldset className="flex flex-col gap-3 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200" disabled={disabled}>
          <legend className="px-1 text-sm font-semibold text-slate-900">
            Price
          </legend>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
              Min
              <input
                type="number"
                min="0"
                className="h-10 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                value={filters.priceRange.min}
                onChange={(event) =>
                  setPriceRange({
                    ...filters.priceRange,
                    min: Number(event.target.value),
                  })
                }
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
              Max
              <input
                type="number"
                min="0"
                className="h-10 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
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

        <fieldset className="flex flex-col gap-3 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200" disabled={disabled}>
          <legend className="px-1 text-sm font-semibold text-slate-900">
            Airlines
          </legend>
          <div className="flex flex-col gap-2.5">
            {airlineOptions.map((airline) => (
              <label
                className="flex items-center gap-2 text-sm font-medium text-slate-700"
                key={airline}
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300"
                  checked={filters.airlines.includes(airline)}
                  onChange={() => toggleAirline(airline)}
                />
                {airline}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200" disabled={disabled}>
          <legend className="px-1 text-sm font-semibold text-slate-900">
            Stops
          </legend>
          <div className="flex flex-col gap-2.5">
            {stopOptions.map((option) => (
              <label
                className="flex items-center gap-2 text-sm font-medium text-slate-700"
                key={option.value}
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300"
                  checked={filters.stops.includes(option.value)}
                  onChange={() => toggleStops(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200" disabled={disabled}>
          <legend className="px-1 text-sm font-semibold text-slate-900">
            Duration
          </legend>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
            Max minutes
            <input
              type="number"
              min="0"
              className="h-10 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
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
