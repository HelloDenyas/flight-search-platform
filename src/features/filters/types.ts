export type FlightFilters = {
  priceRange: {
    min: number;
    max: number;
  };
  airlines: string[];
  stops: number[];
  maxDurationMinutes: number | null;
};
