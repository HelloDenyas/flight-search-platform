import { createServerSupabaseClient } from "@/lib/supabase";
import type { Flight } from "@/types";

type SavedFlightRow = {
  flight_data: Flight;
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
      .select("flight_data")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      return Response.json(
        { error: "Unable to fetch saved flights." },
        { status: 500 },
      );
    }

    return Response.json(
      ((data ?? []) as SavedFlightRow[]).map((row) => row.flight_data),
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
    console.log("[saved-flights POST] incoming body", body);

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

    const supabase = createServerSupabaseClient();
    const { data, error, status, statusText } = await supabase.from("saved_flights").upsert(
      {
        user_id: userId.trim(),
        flight_id: flight.id,
        flight_data: flight,
      },
      {
        onConflict: "user_id,flight_id",
        ignoreDuplicates: true,
      },
    );
    console.log("[saved-flights POST] Supabase response", {
      data,
      error,
      status,
      statusText,
    });

    if (error) {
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
