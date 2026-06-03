"use client";

import { useFiltersStore } from "@/store/filters-store";

export type FilterPanelProps = {
  disabled?: boolean;
};

const airlineOptions = [
  "Duffel Airways",
  "British Airways",
  "Finnair",
  "Lufthansa",
  "KLM",
  "Air France",
  "Ryanair",
  "Wizz Air",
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

const sortOptions = [
  { label: "Cheapest first", value: "price" },
  { label: "Fastest travel time", value: "duration" },
  { label: "Earliest departure", value: "departure" },
] as const;

const priceSliderMax = 1000;
const priceSliderStep = 10;

function clampPrice(value: number) {
  return Math.min(priceSliderMax, Math.max(0, value));
}

export function FilterPanel({ disabled = false }: FilterPanelProps) {
  const {
    filters,
    setPriceRange,
    toggleAirline,
    toggleStops,
    setSortBy,
    resetFilters,
  } = useFiltersStore();
  const priceMin = clampPrice(filters.priceRange.min);
  const priceMax = clampPrice(
    filters.priceRange.max > 0 ? filters.priceRange.max : priceSliderMax,
  );
  const priceMinPercent = (priceMin / priceSliderMax) * 100;
  const priceMaxPercent = (priceMax / priceSliderMax) * 100;
  const priceTrackBackground = `linear-gradient(to right, var(--range-track-muted) 0%, var(--range-track-muted) ${priceMinPercent}%, var(--range-track-from) ${priceMinPercent}%, var(--range-track-to) ${priceMaxPercent}%, var(--range-track-muted) ${priceMaxPercent}%, var(--range-track-muted) 100%)`;

  return (
    <aside className="rounded-lg border border-white/25 bg-white/15 p-5 shadow-xl shadow-purple-950/40 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-white">Filters</h2>
          <p className="text-sm font-medium text-purple-200">
            Refine price, airlines, stops, and sorting
          </p>
        </div>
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
        <fieldset className="flex flex-col gap-3 rounded-md border border-white/15 bg-purple-950/25 p-4 disabled:opacity-55" disabled={disabled}>
          <legend className="px-1 text-sm font-bold text-white">
            Price
          </legend>
          <div className="rounded-md border border-white/20 bg-white/10 p-3 backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between text-xs font-semibold text-purple-100">
              <span>From {priceMin} EUR</span>
              <span>To {priceMax} EUR</span>
            </div>
            <div className="relative h-8">
              <div
                className="absolute left-0 right-0 top-1/2 h-2 -translate-y-1/2 rounded-full shadow-inner shadow-purple-950/50"
                style={{ background: priceTrackBackground }}
              />
              <input
                aria-label="Minimum price"
                className="pointer-events-none absolute left-0 top-1/2 h-2 w-full -translate-y-1/2 appearance-none bg-transparent outline-none [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[var(--range-thumb)] [&::-moz-range-thumb]:shadow-[0_0_16px_var(--range-thumb-shadow)] [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[var(--range-thumb)] [&::-webkit-slider-thumb]:shadow-[0_0_16px_var(--range-thumb-shadow)]"
                max={priceSliderMax}
                min="0"
                step={priceSliderStep}
                type="range"
                value={priceMin}
                onChange={(event) => {
                  const nextMin = Math.min(
                    Number(event.target.value),
                    priceMax - priceSliderStep,
                  );

                  setPriceRange({
                    min: nextMin,
                    max: filters.priceRange.max > 0 ? priceMax : priceSliderMax,
                  });
                }}
              />
              <input
                aria-label="Maximum price"
                className="pointer-events-none absolute left-0 top-1/2 h-2 w-full -translate-y-1/2 appearance-none bg-transparent outline-none [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[var(--range-thumb)] [&::-moz-range-thumb]:shadow-[0_0_18px_var(--range-thumb-shadow)] [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[var(--range-thumb)] [&::-webkit-slider-thumb]:shadow-[0_0_18px_var(--range-thumb-shadow)]"
                max={priceSliderMax}
                min="0"
                step={priceSliderStep}
                type="range"
                value={priceMax}
                onChange={(event) => {
                  const nextMax = Math.max(
                    Number(event.target.value),
                    priceMin + priceSliderStep,
                  );

                  setPriceRange({
                    min: priceMin,
                    max: nextMax,
                  });
                }}
              />
            </div>
          </div>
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
                    min: clampPrice(Number(event.target.value)),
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
                    max: clampPrice(Number(event.target.value)),
                  })
                }
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3 rounded-md border border-white/15 bg-purple-950/25 p-4 disabled:opacity-55" disabled={disabled}>
          <legend className="px-1 text-sm font-bold text-white">Airlines</legend>
          <details className="group relative">
            <summary className="flex h-10 cursor-pointer list-none items-center justify-between rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm font-semibold text-white outline-none transition hover:border-violet-300/60">
              {filters.airlines.length > 0
                ? `${filters.airlines.length} selected`
                : "Any airline"}
              <span className="text-purple-200 group-open:rotate-180">v</span>
            </summary>
            <div className="absolute left-0 right-0 z-40 mt-2 max-h-56 overflow-y-auto rounded-md border border-violet-300/30 bg-purple-950/95 p-2 shadow-xl shadow-purple-950/50">
              {airlineOptions.map((airline) => (
                <label
                  className="flex cursor-pointer items-center gap-2 rounded px-2 py-2 text-sm font-medium text-purple-100 transition hover:bg-white/10 hover:text-white"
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
          </details>
        </fieldset>

        <fieldset className="flex flex-col gap-3 rounded-md border border-white/15 bg-purple-950/25 p-4 disabled:opacity-55" disabled={disabled}>
          <legend className="px-1 text-sm font-bold text-white">
            Stops
          </legend>
          <div className="grid gap-2">
            {stopOptions.map((option) => (
              <label
                className="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 text-sm font-medium text-purple-100 transition hover:border-violet-300/40 hover:bg-white/10"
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

        <fieldset className="flex flex-col gap-3 rounded-md border border-white/15 bg-purple-950/25 p-4 disabled:opacity-55" disabled={disabled}>
          <legend className="px-1 text-sm font-bold text-white">
            Sort
          </legend>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-purple-100">
            Order results
            <select
              className="h-10 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm font-semibold text-white shadow-inner shadow-purple-950/30 outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40 disabled:bg-purple-950/30"
              value={filters.sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as typeof filters.sortBy)
              }
            >
              {sortOptions.map((option) => (
                <option
                  className="bg-purple-950 text-white"
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </fieldset>
      </div>
    </aside>
  );
}
