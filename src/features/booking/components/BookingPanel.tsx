"use client";

import { SignInButton, useUser } from "@clerk/nextjs";
import { useEffect, useRef } from "react";

import { BookingConfirmation } from "@/features/booking/components/BookingConfirmation";
import { PassengerForm } from "@/features/booking/components/PassengerForm";
import { PaymentForm } from "@/features/booking/components/PaymentForm";
import { useBooking } from "@/features/booking/hooks/useBooking";
import { getCityNameForIataCode } from "@/lib/popular-destinations";
import { useBookingStore } from "@/store/booking-store";
import type { Flight } from "@/types";

const stepLabels = ["Summary", "Passenger", "Payment", "Confirmation"];

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function FlightSummary({
  flight,
  formattedPrice,
}: {
  flight: Flight;
  formattedPrice: string;
}) {
  return (
    <div className="rounded-lg border border-white/20 bg-white/10 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-purple-200">
            Flight Summary
          </p>
          <h3 className="mt-2 text-2xl font-black text-white">
            {getCityNameForIataCode(flight.origin)} to{" "}
            {getCityNameForIataCode(flight.destination)}
          </h3>
          <p className="mt-1 text-sm font-medium text-purple-200">
            {flight.origin} → {flight.destination} · {flight.airline}{" "}
            {flight.flightNumber}
          </p>
        </div>
        <p className="text-3xl font-black text-white">{formattedPrice}</p>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-md border border-white/15 bg-purple-950/35 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-purple-300">
            Depart
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            {formatDateTime(flight.departureTime)}
          </p>
        </div>
        <div className="rounded-md border border-white/15 bg-purple-950/35 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-purple-300">
            Arrive
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            {formatDateTime(flight.arrivalTime)}
          </p>
        </div>
      </div>
    </div>
  );
}

export function BookingPanel() {
  const { isLoaded, isSignedIn, user } = useUser();
  const selectedFlight = useBookingStore((state) => state.selectedFlight);
  const closeBooking = useBookingStore((state) => state.closeBooking);
  const booking = useBooking();
  const previousFlightIdRef = useRef<string | null>(null);

  useEffect(() => {
    const nextFlightId = selectedFlight?.id ?? null;

    if (previousFlightIdRef.current === nextFlightId) {
      return;
    }

    previousFlightIdRef.current = nextFlightId;

    if (!selectedFlight) {
      booking.reset();
    }
  }, [booking, selectedFlight]);

  if (!selectedFlight) {
    return null;
  }

  const formattedPrice = formatPrice(
    selectedFlight.price,
    selectedFlight.currency,
  );

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-purple-950/80 px-4 py-6 text-white backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col gap-5">
        <div className="flex items-center justify-between gap-4 rounded-lg border border-white/20 bg-white/10 p-4 shadow-xl shadow-purple-950/40 backdrop-blur-md">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-purple-200">
              Flight Search Platform
            </p>
            <h2 className="text-2xl font-black text-white">Checkout</h2>
          </div>
          <button
            className="h-10 rounded-md border border-violet-300/40 bg-white/10 px-4 text-sm font-semibold text-violet-100 transition hover:bg-white/15"
            type="button"
            onClick={closeBooking}
          >
            Close
          </button>
        </div>

        <div className="rounded-lg border border-white/20 bg-white/10 p-5 shadow-xl shadow-purple-950/40 backdrop-blur-md">
          <div className="mb-5 grid gap-2 sm:grid-cols-4">
            {stepLabels.map((label, index) => (
              <div
                className={`rounded-md border px-3 py-2 text-sm font-bold ${
                  stepLabels.indexOf(label) <=
                  stepLabels.indexOf(
                    booking.step === "summary"
                      ? "Summary"
                      : booking.step === "passenger"
                        ? "Passenger"
                        : booking.step === "payment"
                          ? "Payment"
                          : "Confirmation",
                  )
                    ? "border-fuchsia-300/40 bg-fuchsia-500/15 text-white"
                    : "border-white/10 bg-white/5 text-purple-200"
                }`}
                key={label}
              >
                {index + 1}. {label}
              </div>
            ))}
          </div>

          {!isLoaded ? (
            <div className="rounded-md border border-white/20 bg-white/10 p-6 text-sm font-semibold text-purple-100">
              Checking sign-in...
            </div>
          ) : !isSignedIn ? (
            <div className="grid gap-4 rounded-md border border-white/20 bg-white/10 p-6">
              <h3 className="text-xl font-bold text-white">Sign in to book</h3>
              <p className="text-sm font-medium text-purple-200">
                You need an account before starting checkout.
              </p>
              <SignInButton mode="modal">
                <button
                  className="h-11 w-fit rounded-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 text-sm font-bold text-white transition hover:brightness-110"
                  type="button"
                >
                  Sign in
                </button>
              </SignInButton>
            </div>
          ) : (
            <div className="grid gap-5">
              {booking.step !== "confirmation" ? (
                <FlightSummary
                  flight={selectedFlight}
                  formattedPrice={formattedPrice}
                />
              ) : null}

              {booking.step === "summary" ? (
                <div className="flex justify-end">
                  <button
                    className="h-11 rounded-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 text-sm font-bold text-white transition hover:brightness-110"
                    type="button"
                    onClick={() => booking.setStep("passenger")}
                  >
                    Continue to passenger details
                  </button>
                </div>
              ) : null}

              {booking.step === "passenger" ? (
                <PassengerForm
                  isValid={booking.isPassengerValid}
                  passengerDetails={booking.passengerDetails}
                  onBack={() => booking.setStep("summary")}
                  onChange={booking.setPassengerDetails}
                  onNext={() => booking.setStep("payment")}
                />
              ) : null}

              {booking.step === "payment" ? (
                <PaymentForm
                  isSubmitting={booking.isSubmitting}
                  isValid={booking.isPaymentValid}
                  paymentDetails={booking.paymentDetails}
                  onBack={() => booking.setStep("passenger")}
                  onChange={booking.setPaymentDetails}
                  onSubmit={() => {
                    if (!user?.id) {
                      return;
                    }

                    void booking.submitBooking(selectedFlight, user.id);
                  }}
                />
              ) : null}

              {booking.step === "confirmation" && booking.bookingReference ? (
                <BookingConfirmation
                  bookingReference={booking.bookingReference}
                  flight={selectedFlight}
                  formattedPrice={formattedPrice}
                  onClose={closeBooking}
                />
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
