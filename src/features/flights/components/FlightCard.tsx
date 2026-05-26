import type { Flight } from "@/types";

export type FlightCardProps = {
  flight: Flight;
  isSaved?: boolean;
  onToggleSaved?: (flight: Flight) => void;
};

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
});

function formatDuration(durationMinutes: number) {
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;

  if (hours === 0) {
    return `${minutes}m`;
  }

  if (minutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${minutes}m`;
}

function formatStops(stops: number) {
  if (stops === 0) {
    return "Direct";
  }

  if (stops === 1) {
    return "1 stop";
  }

  return `${stops} stops`;
}

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function FlightCard({
  flight,
  isSaved = false,
  onToggleSaved,
}: FlightCardProps) {
  const departureTime = timeFormatter.format(new Date(flight.departureTime));
  const arrivalTime = timeFormatter.format(new Date(flight.arrivalTime));

  return (
    <article className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:border-blue-200 hover:shadow-md sm:grid-cols-[1fr_auto]">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold text-slate-950">
            {flight.airline}
          </h3>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {flight.flightNumber}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-[auto_1fr_auto] sm:items-center">
          <div>
            <p className="text-2xl font-semibold text-slate-950">
              {departureTime}
            </p>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              {flight.origin}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm font-medium text-slate-500">
            <div className="h-px bg-blue-200" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>{formatDuration(flight.durationMinutes)}</span>
              <span>{formatStops(flight.stops)}</span>
            </div>
          </div>

          <div className="sm:text-right">
            <p className="text-2xl font-semibold text-slate-950">
              {arrivalTime}
            </p>
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              {flight.destination}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-end justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-col sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
        <p className="text-3xl font-semibold text-blue-700">
          {formatPrice(flight.price, flight.currency)}
        </p>
        {onToggleSaved ? (
          <button
            type="button"
            className="h-10 rounded-md border border-blue-600 px-4 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
            onClick={() => onToggleSaved(flight)}
          >
            {isSaved ? "Saved" : "Save"}
          </button>
        ) : null}
      </div>
    </article>
  );
}
