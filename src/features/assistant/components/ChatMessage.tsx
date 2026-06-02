import type { Message } from "@/features/assistant/types";

export function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[82%] rounded-2xl border px-4 py-3 text-sm font-medium leading-6 shadow-lg backdrop-blur-md ${
          isUser
            ? "border-violet-300/30 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-violet-500/20"
            : "border-white/20 bg-white/10 text-purple-100 shadow-purple-950/30"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
