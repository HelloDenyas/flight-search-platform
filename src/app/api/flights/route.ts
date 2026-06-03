import type { Flight } from "@/types";

type FlightRequestBody = {
  origin?: string;
  destination?: string;
  departureDate?: string;
  passengers?: number;
};

type DuffelOfferResponse = {
  data?: {
    offers?: DuffelOffer[];
  };
  errors?: unknown;
};

type DuffelOffer = {
  id: string;
  slices: DuffelSlice[];
  total_amount: string;
  total_currency: string;
};

type DuffelSlice = {
  origin: {
    iata_code: string;
  };
  destination: {
    iata_code: string;
  };
  duration: string;
  segments: DuffelSegment[];
};

type DuffelSegment = {
  departing_at: string;
  arriving_at: string;
  operating_carrier: {
    name: string;
  };
  operating_carrier_flight_number: string;
};

function parseIsoDurationToMinutes(duration: string) {
  const match = duration.match(
    /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/,
  );

  if (!match) {
    return 0;
  }

  const [, days = "0", hours = "0", minutes = "0", seconds = "0"] = match;

  return (
    Number(days) * 24 * 60 +
    Number(hours) * 60 +
    Number(minutes) +
    Math.ceil(Number(seconds) / 60)
  );
}

function buildPassengers(passengerCount: number) {
  return Array.from({ length: passengerCount }, () => ({ type: "adult" }));
}

function mapDuffelOfferToFlight(offer: DuffelOffer): Flight {
  const slice = offer.slices[0];
  const segment = slice.segments[0];

  return {
    id: offer.id,
    airline: segment.operating_carrier.name,
    flightNumber: segment.operating_carrier_flight_number,
    origin: slice.origin.iata_code,
    destination: slice.destination.iata_code,
    departureTime: segment.departing_at,
    arrivalTime: segment.arriving_at,
    durationMinutes: parseIsoDurationToMinutes(slice.duration),
    stops: slice.segments.length - 1,
    price: parseFloat(offer.total_amount),
    currency: offer.total_currency,
  };
}

export async function POST(request: Request) {
  const token = process.env.DUFFEL_API_TOKEN;
  console.log("[flights route] has Duffel token", !!token);

  try {
    const body = (await request.json()) as FlightRequestBody;
    console.log("[flights route] request body", body);

    if (!token) {
      return Response.json(
        { error: "Duffel API token is not configured." },
        { status: 500 },
      );
    }

    const origin = body.origin?.trim().toUpperCase();
    const destination = body.destination?.trim().toUpperCase();
    const departureDate = body.departureDate?.trim();
    const passengerCount = Math.max(1, body.passengers ?? 1);

    if (!origin || !destination || !departureDate) {
      return Response.json(
        { error: "origin, destination, and departureDate are required." },
        { status: 400 },
      );
    }

    const duffelResponse = await fetch(
      "https://api.duffel.com/air/offer_requests",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "Duffel-Version": "v2",
        },
        body: JSON.stringify({
          data: {
            slices: [
              {
                origin,
                destination,
                departure_date: departureDate,
              },
            ],
            passengers: buildPassengers(passengerCount),
            cabin_class: "economy",
            return_offers: true,
          },
        }),
      },
    );

    const duffelResponseBody = await duffelResponse.text();

    if (!duffelResponse.ok) {
      console.error("[flights route] Duffel API request failed", {
        status: duffelResponse.status,
        body: duffelResponseBody,
      });

      return Response.json(
        { error: "Duffel flight search failed." },
        { status: 500 },
      );
    }

    const duffelData = JSON.parse(duffelResponseBody) as DuffelOfferResponse;
    const flights = duffelData.data?.offers?.map(mapDuffelOfferToFlight) ?? [];

    return Response.json(flights);
  } catch (error) {
    console.error("[flights route] Flight search route failed", {
      message:
        error instanceof Error
          ? error.message
          : "Unknown flight search route error.",
      error,
    });

    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to search Duffel flights.",
      },
      { status: 500 },
    );
  }
}
