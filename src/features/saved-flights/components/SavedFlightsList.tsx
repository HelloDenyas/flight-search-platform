"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect, useMemo, useRef, useState } from "react";

import { FlightCard } from "@/features/flights/components/FlightCard";
import { getCityNameForIataCode } from "@/lib/popular-destinations";
import { useBookingStore } from "@/store/booking-store";
import { useSavedFlightsStore } from "@/store/saved-flights-store";
import type { Flight } from "@/types";

export type SavedFlightsListProps = {
  title?: string;
};

type PendingRemoval =
  | { type: "saved-single"; flight: Flight }
  | { type: "saved-multiple"; flightIds: string[] }
  | { type: "booked"; reference: string };

export function SavedFlightsList({
  title = "Saved flights",
}: SavedFlightsListProps) {
  const { isLoaded, user } = useUser();
  const lastSyncedUserIdRef = useRef<string | null>(null);
  const allBookedFlights = useBookingStore((state) => state.bookedFlights);
  const removeBookedFlight = useBookingStore(
    (state) => state.removeBookedFlight,
  );
  const bookedFlights = useMemo(
    () =>
      allBookedFlights.filter((booking) => booking.userId === user?.id),
    [allBookedFlights, user?.id],
  );
  const savedFlights = useSavedFlightsStore((state) => state.savedFlights);
  const clearSavedFlights = useSavedFlightsStore(
    (state) => state.clearSavedFlights,
  );
  const fetchSavedFlights = useSavedFlightsStore(
    (state) => state.fetchSavedFlights,
  );
  const setUserId = useSavedFlightsStore((state) => state.setUserId);
  const unsaveFlight = useSavedFlightsStore((state) => state.unsaveFlight);
  const [selectedFlightIds, setSelectedFlightIds] = useState<string[]>([]);
  const [pendingRemoval, setPendingRemoval] = useState<PendingRemoval | null>(
    null,
  );

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    const nextUserId = user?.id ?? null;

    if (lastSyncedUserIdRef.current === nextUserId) {
      return;
    }

    lastSyncedUserIdRef.current = nextUserId;

    if (!nextUserId) {
      clearSavedFlights();
      return;
    }

    clearSavedFlights();
    setUserId(nextUserId);
    void fetchSavedFlights(nextUserId).catch((error: unknown) => {
      console.error("[saved-flights list] Fetch failed", error);
    });
  }, [
    clearSavedFlights,
    fetchSavedFlights,
    isLoaded,
    setUserId,
    user?.id,
  ]);

  const handleToggleSaved = (flight: Flight) => {
    setPendingRemoval({ type: "saved-single", flight });
  };

  const handleToggleSelectedFlight = (flightId: string) => {
    setSelectedFlightIds((currentIds) =>
      currentIds.includes(flightId)
        ? currentIds.filter((selectedFlightId) => selectedFlightId !== flightId)
        : [...currentIds, flightId],
    );
  };

  const handleRemoveSelectedFlights = () => {
    if (selectedFlightIds.length === 0) {
      return;
    }

    setPendingRemoval({
      type: "saved-multiple",
      flightIds: selectedFlightIds,
    });
  };

  const handleRemoveBookedFlight = (reference: string) => {
    setPendingRemoval({ type: "booked", reference });
  };

  const handleConfirmRemoval = () => {
    if (!pendingRemoval) {
      return;
    }

    if (pendingRemoval.type === "saved-single") {
      unsaveFlight(pendingRemoval.flight.id);
      setSelectedFlightIds((currentIds) =>
        currentIds.filter((flightId) => flightId !== pendingRemoval.flight.id),
      );
    }

    if (pendingRemoval.type === "saved-multiple") {
      pendingRemoval.flightIds.forEach((flightId) => unsaveFlight(flightId));
      setSelectedFlightIds([]);
    }

    if (pendingRemoval.type === "booked") {
      removeBookedFlight(pendingRemoval.reference);
    }

    setPendingRemoval(null);
  };

  const removalTitle =
    pendingRemoval?.type === "booked"
      ? "Remove booked flight?"
      : "Remove saved flight?";
  const removalMessage =
    pendingRemoval?.type === "saved-multiple"
      ? `Remove ${pendingRemoval.flightIds.length} saved ${
          pendingRemoval.flightIds.length === 1 ? "flight" : "flights"
        } from your list?`
      : "This action removes the flight from this section. You can search and add it again later.";

  return (
    <div className="grid gap-5">
      <section className="flex flex-col gap-3 rounded-lg border border-white/25 bg-white/15 p-5 shadow-xl shadow-purple-950/40 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-white">
            Booked flights
          </h2>
          <p className="text-sm font-medium text-purple-200">
            {bookedFlights.length}{" "}
            {bookedFlights.length === 1 ? "booking" : "bookings"}
          </p>
        </div>

        {bookedFlights.length === 0 ? (
          <div className="rounded-lg border border-dashed border-purple-300/50 bg-white/10 p-6 text-sm font-medium text-purple-100 shadow-sm">
            Booked flights will appear here.
          </div>
        ) : (
          <div className="grid gap-3">
            {bookedFlights.map((booking) => (
              <div
                className="rounded-lg border border-white/20 bg-white/10 p-4 shadow-lg shadow-purple-950/30"
                key={booking.reference}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-fuchsia-200">
                      {booking.reference}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {getCityNameForIataCode(booking.flight.origin)} to{" "}
                      {getCityNameForIataCode(booking.flight.destination)}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-purple-200">
                      {booking.flight.origin} to {booking.flight.destination} ·{" "}
                      {booking.flight.airline} {booking.flight.flightNumber}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <p className="text-sm font-semibold text-purple-100">
                      {new Intl.DateTimeFormat("en-GB", {
                        dateStyle: "medium",
                      }).format(new Date(booking.bookedAt))}
                    </p>
                    <button
                      type="button"
                      className="rounded-md border border-red-300/40 bg-red-400/15 px-3 py-2 text-sm font-semibold text-red-100 transition hover:bg-red-400/25 hover:shadow-lg hover:shadow-red-500/20"
                      onClick={() => handleRemoveBookedFlight(booking.reference)}
                    >
                      Remove (test)
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-3 rounded-lg border border-white/25 bg-white/15 p-5 shadow-xl shadow-purple-950/40 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <div className="flex flex-wrap items-center justify-end gap-3">
          {selectedFlightIds.length > 0 ? (
            <button
              type="button"
              className="rounded-md border border-red-300/40 bg-red-400/15 px-3 py-2 text-sm font-semibold text-red-100 transition hover:bg-red-400/25 hover:shadow-lg hover:shadow-red-500/20"
              onClick={handleRemoveSelectedFlights}
            >
              Remove selected ({selectedFlightIds.length})
            </button>
          ) : null}
          <p className="text-sm font-medium text-purple-200">
            {savedFlights.length}{" "}
            {savedFlights.length === 1 ? "flight" : "flights"} saved
          </p>
        </div>
      </div>

      {savedFlights.length === 0 ? (
        <div className="rounded-lg border border-dashed border-purple-300/50 bg-white/10 p-6 text-sm font-medium text-purple-100 shadow-sm">
          Saved flights will appear here.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {savedFlights.map((flight) => (
            <div className="grid gap-2" key={flight.id}>
              <label className="flex w-fit items-center gap-2 rounded-md border border-violet-300/30 bg-white/10 px-3 py-2 text-sm font-semibold text-violet-100">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-violet-200/50 bg-purple-950/60 accent-violet-400"
                  checked={selectedFlightIds.includes(flight.id)}
                  onChange={() => handleToggleSelectedFlight(flight.id)}
                />
                Select to remove
              </label>
              <FlightCard
                flight={flight}
                isSaved
                savedActionLabel="Remove"
                onToggleSaved={handleToggleSaved}
              />
            </div>
          ))}
        </div>
      )}
      </section>

      {pendingRemoval ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-purple-950/70 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-white/25 bg-white/15 p-5 shadow-2xl shadow-purple-950/60 backdrop-blur-md">
            <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
              Confirm removal
            </p>
            <h3 className="mt-2 text-2xl font-bold text-white">
              {removalTitle}
            </h3>
            <p className="mt-3 text-sm font-medium text-purple-100">
              {removalMessage}
            </p>
            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                className="rounded-md border border-violet-300/40 bg-white/10 px-4 py-2 text-sm font-semibold text-violet-100 transition hover:bg-white/15"
                onClick={() => setPendingRemoval(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded-md border border-red-300/40 bg-red-400/20 px-4 py-2 text-sm font-semibold text-red-100 transition hover:bg-red-400/30 hover:shadow-lg hover:shadow-red-500/20"
                onClick={handleConfirmRemoval}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
