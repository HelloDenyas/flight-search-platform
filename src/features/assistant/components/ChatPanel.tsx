"use client";

import type { FormEvent } from "react";

import { ChatMessage } from "@/features/assistant/components/ChatMessage";
import { useChat } from "@/features/assistant/hooks/useChat";

export function ChatPanel() {
  const { messages, input, setInput, isLoading, error, sendMessage } =
    useChat();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage();
  };

  return (
    <section className="rounded-lg border border-white/20 bg-white/10 p-5 shadow-xl shadow-purple-950/30 backdrop-blur-md">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
            Travel assistant
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Ask about your trip
          </h2>
        </div>
        <p className="max-w-md text-sm font-medium text-purple-200">
          Routes, airports, baggage, timing, prep, and practical travel tips.
        </p>
      </div>

      <div className="mt-5 flex min-h-[420px] flex-col gap-3 rounded-lg border border-white/15 bg-white/5 p-4">
        {messages.length === 0 ? (
          <div className="grid flex-1 place-items-center rounded-lg border border-dashed border-purple-300/40 bg-white/5 p-6 text-center text-sm font-medium text-purple-100">
            Ask me about routes, airports, baggage, or travel tips.
          </div>
        ) : (
          messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}

        {isLoading ? (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-purple-100 shadow-lg shadow-purple-950/30 backdrop-blur-md">
              Thinking...
            </div>
          </div>
        ) : null}
      </div>

      {error ? (
        <p className="mt-3 rounded-md border border-red-300/35 bg-red-500/15 px-4 py-3 text-sm font-medium text-red-100">
          {error}
        </p>
      ) : null}

      <form className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]" onSubmit={handleSubmit}>
        <textarea
          className="min-h-24 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white shadow-inner shadow-purple-950/30 outline-none backdrop-blur-md transition placeholder:text-purple-300 focus:border-violet-300 focus:ring-2 focus:ring-violet-400/30"
          placeholder="Ask about VNO to London, baggage rules, best departure times..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button
          type="submit"
          className="h-12 rounded-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 text-sm font-bold text-white transition hover:brightness-110 hover:shadow-lg hover:shadow-violet-500/30 disabled:cursor-not-allowed disabled:opacity-50 sm:self-end"
          disabled={isLoading || input.trim().length === 0}
        >
          Send
        </button>
      </form>
    </section>
  );
}
