"use client";

export type PassengerCounterProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
};

export function PassengerCounter({
  value,
  min = 1,
  max = 9,
  onChange,
}: PassengerCounterProps) {
  const canDecrease = value > min;
  const canIncrease = value < max;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-purple-100">Passengers</span>
      <div className="flex h-11 items-center overflow-hidden rounded-md border border-white/20 bg-purple-950/40 shadow-sm">
        <button
          type="button"
          className="h-full w-11 text-lg font-medium text-purple-100 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:text-purple-300/40"
          disabled={!canDecrease}
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label="Decrease passengers"
        >
          -
        </button>
        <span className="min-w-10 text-center text-sm font-semibold text-white">
          {value}
        </span>
        <button
          type="button"
          className="h-full w-11 text-lg font-medium text-purple-100 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:text-purple-300/40"
          disabled={!canIncrease}
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label="Increase passengers"
        >
          +
        </button>
      </div>
    </div>
  );
}
