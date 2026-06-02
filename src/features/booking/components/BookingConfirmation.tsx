"use client";

import type { Flight } from "@/types";
import { getCityNameForIataCode } from "@/lib/popular-destinations";

export type BookingConfirmationProps = {
  flight: Flight;
  bookingReference: string;
  formattedPrice: string;
  onClose: () => void;
};

export function BookingConfirmation({
  flight,
  bookingReference,
  formattedPrice,
  onClose,
}: BookingConfirmationProps) {
  return (
    <div className="grid gap-5 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-fuchsia-300/40 bg-fuchsia-500/20 text-2xl font-black text-white shadow-lg shadow-fuchsia-950/40">
        ✓
      </div>
      <div>
        <h3 className="text-2xl font-bold text-white">Booking confirmed</h3>
        <p className="mt-1 text-sm font-medium text-purple-200">
          Reference {bookingReference}
        </p>
      </div>
      <div className="rounded-md border border-white/20 bg-white/10 p-4 text-left">
        <p className="text-sm font-semibold text-purple-200">Trip</p>
        <p className="mt-1 text-lg font-bold text-white">
          {getCityNameForIataCode(flight.origin)} to{" "}
          {getCityNameForIataCode(flight.destination)}
        </p>
        <p className="mt-1 text-sm font-medium text-purple-200">
          {flight.origin} → {flight.destination} · {flight.airline}{" "}
          {flight.flightNumber}
        </p>
        <p className="mt-3 text-3xl font-black text-white">{formattedPrice}</p>
      </div>
      <button
        className="h-11 rounded-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 text-sm font-bold text-white transition hover:brightness-110"
        type="button"
        onClick={onClose}
      >
        Close
      </button>
    </div>
  );
}
