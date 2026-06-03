export type PlaceSuggestion = {
  id: string;
  type: "airport" | "city";
  name: string;
  cityName: string | null;
  countryCode: string;
  iataCode: string;
};

type DuffelPlaceResponse = {
  data?: DuffelPlace[];
};

type DuffelPlace = {
  id: string;
  type: "airport" | "city";
  name: string;
  city_name: string | null;
  iata_country_code: string;
  iata_code: string;
};

function mapDuffelPlaceToSuggestion(place: DuffelPlace): PlaceSuggestion {
  return {
    id: place.id,
    type: place.type,
    name: place.name,
    cityName: place.city_name,
    countryCode: place.iata_country_code,
    iataCode: place.iata_code,
  };
}

export async function GET(request: Request) {
  const token = process.env.DUFFEL_API_TOKEN;
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query")?.trim();

  if (!query) {
    return Response.json([]);
  }

  if (!token) {
    return Response.json(
      { error: "Duffel API token is not configured." },
      { status: 500 },
    );
  }

  try {
    const duffelUrl = new URL("https://api.duffel.com/places/suggestions");
    duffelUrl.searchParams.set("query", query);

    const duffelResponse = await fetch(duffelUrl, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
        "Duffel-Version": "v2",
      },
    });

    if (!duffelResponse.ok) {
      return Response.json(
        { error: "Duffel places search failed." },
        { status: 500 },
      );
    }

    const data = (await duffelResponse.json()) as DuffelPlaceResponse;

    return Response.json(
      (data.data ?? []).map(mapDuffelPlaceToSuggestion).slice(0, 8),
    );
  } catch (error) {
    console.error("[places route] Duffel places search failed", error);

    return Response.json(
      { error: "Unable to search places." },
      { status: 500 },
    );
  }
}
