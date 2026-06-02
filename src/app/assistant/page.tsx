import { AppHeader } from "@/components/layout/AppHeader";
import { ChatPanel } from "@/features/assistant/components/ChatPanel";

export default function AssistantPage() {
  return (
    <main className="min-h-screen px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <AppHeader />

        <ChatPanel />
      </div>
    </main>
  );
}
