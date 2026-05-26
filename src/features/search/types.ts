export type FlightSearchQuery = {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string | null;
  passengers: number;
};
