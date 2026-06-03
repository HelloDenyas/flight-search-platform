import type { Flight } from "@/types";
import { getCityNameForIataCode } from "@/lib/popular-destinations";
import { useBookingStore } from "@/store/booking-store";

export type FlightCardProps = {
  flight: Flight;
  isSaved?: boolean;
  savedActionLabel?: string;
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
  savedActionLabel = "Saved",
  onToggleSaved,
}: FlightCardProps) {
  const departureTime = timeFormatter.format(new Date(flight.departureTime));
  const arrivalTime = timeFormatter.format(new Date(flight.arrivalTime));
  const originCityName = getCityNameForIataCode(flight.origin);
  const destinationCityName = getCityNameForIataCode(flight.destination);
  const openBooking = useBookingStore((state) => state.openBooking);

  return (
    <article className="grid gap-4 rounded-lg border border-white/25 bg-white/10 p-5 shadow-xl shadow-purple-950/40 backdrop-blur-md transition hover:border-violet-300/60 hover:bg-white/15 hover:shadow-violet-500/25 sm:grid-cols-[1fr_auto]">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold text-violet-200">
            {flight.airline}
          </h3>
          <span className="rounded-full border border-purple-300/30 bg-white/5 px-2.5 py-1 text-xs font-semibold text-purple-200">
            {flight.flightNumber}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-[auto_1fr_auto] sm:items-center">
          <div className="min-w-32">
            <p className="text-2xl font-semibold text-white">
              {departureTime}
            </p>
            <p className="text-base font-semibold text-white">
              {originCityName}
            </p>
            <p className="text-xs font-semibold uppercase tracking-wide text-purple-300">
              {flight.origin}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm font-medium text-purple-200">
            <div className="border-t border-violet-400/40 shadow-[0_0_14px_rgba(167,139,250,0.45)]" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>{formatDuration(flight.durationMinutes)}</span>
              <span>{formatStops(flight.stops)}</span>
            </div>
          </div>

          <div className="min-w-32 sm:text-right">
            <p className="text-2xl font-semibold text-white">
              {arrivalTime}
            </p>
            <p className="text-base font-semibold text-white">
              {destinationCityName}
            </p>
            <p className="text-xs font-semibold uppercase tracking-wide text-purple-300">
              {flight.destination}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-end justify-between gap-3 border-t border-white/10 pt-4 sm:flex-col sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
        <p className="text-3xl font-bold text-white">
          {formatPrice(flight.price, flight.currency)}
        </p>
        <div className="flex flex-wrap justify-end gap-2 sm:w-28 sm:flex-col">
          <button
            type="button"
            className="h-10 rounded-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 text-sm font-bold text-white transition hover:brightness-110 hover:shadow-lg hover:shadow-violet-500/30"
            onClick={() => openBooking(flight)}
          >
            Select
          </button>
          {onToggleSaved ? (
            <button
              type="button"
              className={`h-10 rounded-md px-4 text-sm font-semibold transition hover:shadow-lg hover:shadow-violet-500/30 ${
                isSaved
                  ? "border border-violet-300/40 bg-violet-300/15 text-violet-100 hover:bg-violet-300/25"
                  : "border border-violet-300/40 bg-white/10 text-violet-100 hover:bg-white/15"
              }`}
              onClick={() => onToggleSaved(flight)}
            >
              {isSaved ? savedActionLabel : "Save"}
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
