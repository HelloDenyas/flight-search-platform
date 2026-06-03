import { createServerSupabaseClient } from "@/lib/supabase";
import type { Flight } from "@/types";

type SavedFlightRow = {
  flight_id: string;
  airline: string;
  flight_number: string;
  origin: string;
  destination: string;
  departure_time: string;
  arrival_time: string;
  duration_minutes: number;
  stops: number;
  price: number | string;
  currency: string;
};

type SaveFlightRequestBody = Flight & {
  userId?: string;
};

type DeleteSavedFlightRequestBody = {
  userId?: string;
  flightId?: string;
};

const requiredFlightFields = [
  "id",
  "airline",
  "flightNumber",
  "origin",
  "destination",
  "departureTime",
  "arrivalTime",
  "durationMinutes",
  "stops",
  "price",
  "currency",
] satisfies Array<keyof Flight>;

function isFlight(value: unknown): value is Flight {
  if (!value || typeof value !== "object") {
    return false;
  }

  return requiredFlightFields.every((field) => field in value);
}

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

function mapSavedFlightRowToFlight(row: SavedFlightRow): Flight {
  return {
    id: row.flight_id,
    airline: row.airline,
    flightNumber: row.flight_number,
    origin: row.origin,
    destination: row.destination,
    departureTime: row.departure_time,
    arrivalTime: row.arrival_time,
    durationMinutes: row.duration_minutes,
    stops: row.stops,
    price: Number(row.price),
    currency: row.currency,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId")?.trim();

  if (!userId) {
    return Response.json({ error: "userId is required." }, { status: 400 });
  }

  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from("saved_flights")
      .select(
        "flight_id, airline, flight_number, origin, destination, departure_time, arrival_time, duration_minutes, stops, price, currency",
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[saved-flights GET] Supabase error", error);

      return Response.json(
        { error: "Unable to fetch saved flights." },
        { status: 500 },
      );
    }

    return Response.json(
      ((data ?? []) as SavedFlightRow[]).map(mapSavedFlightRowToFlight),
    );
  } catch (error) {
    return Response.json(
      { error: getErrorMessage(error, "Unable to fetch saved flights.") },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SaveFlightRequestBody;
    const { userId, ...flight } = body;

    if (!userId?.trim()) {
      return Response.json({ error: "userId is required." }, { status: 400 });
    }

    if (!isFlight(flight)) {
      return Response.json(
        { error: "A complete flight object is required." },
        { status: 400 },
      );
    }

    const trimmedUserId = userId.trim();
    const supabase = createServerSupabaseClient();
    const { data: existingSavedFlight, error: existingError } = await supabase
      .from("saved_flights")
      .select("id")
      .eq("user_id", trimmedUserId)
      .eq("flight_id", flight.id)
      .maybeSingle();

    if (existingError) {
      console.error("[saved-flights POST] Supabase duplicate check error", {
        error: existingError,
      });

      return Response.json(
        { error: "Unable to save flight." },
        { status: 500 },
      );
    }

    if (existingSavedFlight) {
      return Response.json({ saved: true, duplicate: true }, { status: 200 });
    }

    const { data, error, status, statusText } = await supabase
      .from("saved_flights")
      .insert({
        user_id: trimmedUserId,
        flight_id: flight.id,
        airline: flight.airline,
        flight_number: flight.flightNumber,
        origin: flight.origin,
        destination: flight.destination,
        departure_time: flight.departureTime,
        arrival_time: flight.arrivalTime,
        duration_minutes: flight.durationMinutes,
        stops: flight.stops,
        price: flight.price,
        currency: flight.currency,
      })
      .select("id")
      .single();

    console.log("[saved-flights POST] Supabase response", {
      data,
      error,
      status,
      statusText,
    });

    if (error) {
      console.error("[saved-flights POST] Supabase insert error", error);

      return Response.json(
        { error: "Unable to save flight." },
        { status: 500 },
      );
    }

    return Response.json({ saved: true }, { status: 201 });
  } catch (error) {
    return Response.json(
      { error: getErrorMessage(error, "Unable to save flight.") },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const body = (await request.json()) as DeleteSavedFlightRequestBody;
    const userId = body.userId?.trim();
    const flightId = body.flightId?.trim();

    if (!userId || !flightId) {
      return Response.json(
        { error: "userId and flightId are required." },
        { status: 400 },
      );
    }

    const supabase = createServerSupabaseClient();
    const { error } = await supabase
      .from("saved_flights")
      .delete()
      .eq("user_id", userId)
      .eq("flight_id", flightId);

    if (error) {
      return Response.json(
        { error: "Unable to delete saved flight." },
        { status: 500 },
      );
    }

    return new Response(null, { status: 204 });
  } catch (error) {
    return Response.json(
      { error: getErrorMessage(error, "Unable to delete saved flight.") },
      { status: 500 },
    );
  }
}
