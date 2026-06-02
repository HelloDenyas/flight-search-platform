export type BookingStep =
  | "summary"
  | "passenger"
  | "payment"
  | "confirmation";

export type PassengerDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type PaymentDetails = {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
};

export type BookedFlight = {
  flight: import("@/types").Flight;
  reference: string;
  userId: string;
  bookedAt: string;
};
