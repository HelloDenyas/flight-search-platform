"use client";

import { useState } from "react";

import type {
  BookingStep,
  PassengerDetails,
  PaymentDetails,
} from "@/features/booking/types";
import { generateBookingReference } from "@/mocks/bookings/bookings.mock";
import { useBookingStore } from "@/store/booking-store";
import type { Flight } from "@/types";

const initialPassengerDetails: PassengerDetails = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

const initialPaymentDetails: PaymentDetails = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
};

export function isPassengerDetailsValid(passengerDetails: PassengerDetails) {
  return (
    passengerDetails.firstName.trim().length > 0 &&
    passengerDetails.lastName.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(passengerDetails.email.trim())
  );
}

export function isPaymentDetailsValid(paymentDetails: PaymentDetails) {
  const cardDigits = paymentDetails.cardNumber.replace(/\D/g, "");
  const cvcDigits = paymentDetails.cvc.replace(/\D/g, "");

  return (
    paymentDetails.cardholderName.trim().length > 0 &&
    cardDigits.length >= 12 &&
    paymentDetails.expiry.trim().length >= 4 &&
    cvcDigits.length >= 3
  );
}

export function useBooking() {
  const setBookingConfirmed = useBookingStore(
    (state) => state.setBookingConfirmed,
  );
  const addBookedFlight = useBookingStore((state) => state.addBookedFlight);
  const [step, setStep] = useState<BookingStep>("summary");
  const [passengerDetails, setPassengerDetails] = useState<PassengerDetails>(
    initialPassengerDetails,
  );
  const [paymentDetails, setPaymentDetails] =
    useState<PaymentDetails>(initialPaymentDetails);
  const [bookingReference, setBookingReference] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const reset = () => {
    setStep("summary");
    setPassengerDetails(initialPassengerDetails);
    setPaymentDetails(initialPaymentDetails);
    setBookingReference(null);
    setIsSubmitting(false);
  };

  const submitBooking = async (flight: Flight, userId: string) => {
    if (!isPaymentDetailsValid(paymentDetails)) {
      return;
    }

    setIsSubmitting(true);

    await new Promise((resolve) => window.setTimeout(resolve, 650));

    const reference = generateBookingReference();

    addBookedFlight({
      flight,
      reference,
      userId,
      bookedAt: new Date().toISOString(),
    });
    setBookingReference(reference);
    setBookingConfirmed();
    setStep("confirmation");
    setIsSubmitting(false);
  };

  return {
    step,
    setStep,
    passengerDetails,
    setPassengerDetails,
    paymentDetails,
    setPaymentDetails,
    bookingReference,
    isSubmitting,
    reset,
    submitBooking,
    isPassengerValid: isPassengerDetailsValid(passengerDetails),
    isPaymentValid: isPaymentDetailsValid(paymentDetails),
  };
}
