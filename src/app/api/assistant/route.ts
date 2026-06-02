import type { AssistantApiMessage } from "@/features/assistant/types";

const systemPrompt =
  "You are a helpful flight search and travel assistant. Help users with routes, airports, flight timing, pricing, baggage, and travel preparation. Be concise and practical. If asked about live flight availability or prices, explain that the user should use the search feature in the app for real-time results.";

type AssistantRequestBody = {
  messages?: AssistantApiMessage[];
};

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
};

function toGeminiRole(role: AssistantApiMessage["role"]) {
  return role === "assistant" ? "model" : "user";
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "Gemini API key is not configured." },
      { status: 500 },
    );
  }

  try {
    const body = (await request.json()) as AssistantRequestBody;
    const messages = body.messages ?? [];

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: messages.map((message) => ({
            role: toGeminiRole(message.role),
            parts: [{ text: message.content }],
          })),
        }),
      },
    );

    const data = (await geminiResponse.json()) as GeminiResponse;

    if (!geminiResponse.ok) {
      return Response.json(
        { error: "Assistant request failed." },
        { status: 500 },
      );
    }

    const message = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!message) {
      return Response.json(
        { error: "Assistant returned an empty response." },
        { status: 500 },
      );
    }

    return Response.json({ message });
  } catch (error) {
    console.error("[assistant route] Request failed", error);
    return Response.json(
      { error: "Unable to get assistant response." },
      { status: 500 },
    );
  }
}
