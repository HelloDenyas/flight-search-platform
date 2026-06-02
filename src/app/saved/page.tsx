import { AppHeader } from "@/components/layout/AppHeader";
import { BookingPanel } from "@/features/booking/components/BookingPanel";
import { SavedFlightsList } from "@/features/saved-flights/components/SavedFlightsList";

export default function SavedPage() {
  return (
    <main className="min-h-screen px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <AppHeader />

        <SavedFlightsList />
      </div>
      <BookingPanel />
    </main>
  );
}
