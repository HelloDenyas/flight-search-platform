export type PopularDestination = {
  iataCode: string;
  cityName: string;
};

export const popularDestinations: PopularDestination[] = [
  { iataCode: "LHR", cityName: "London" },
  { iataCode: "CDG", cityName: "Paris" },
  { iataCode: "AMS", cityName: "Amsterdam" },
  { iataCode: "BCN", cityName: "Barcelona" },
  { iataCode: "FCO", cityName: "Rome" },
  { iataCode: "BER", cityName: "Berlin" },
  { iataCode: "CPH", cityName: "Copenhagen" },
  { iataCode: "DUB", cityName: "Dublin" },
  { iataCode: "WAW", cityName: "Warsaw" },
  { iataCode: "RIX", cityName: "Riga" },
  { iataCode: "MAD", cityName: "Madrid" },
  { iataCode: "VIE", cityName: "Vienna" },
  { iataCode: "PRG", cityName: "Prague" },
  { iataCode: "MXP", cityName: "Milan" },
  { iataCode: "ARN", cityName: "Stockholm" },
];

const airportCityNames = new Map(
  [
    ...popularDestinations,
    { iataCode: "VNO", cityName: "Vilnius" },
    { iataCode: "KUN", cityName: "Kaunas" },
  ].map((destination) => [destination.iataCode, destination.cityName]),
);

export function getCityNameForIataCode(iataCode: string) {
  return airportCityNames.get(iataCode.trim().toUpperCase()) ?? iataCode;
}
