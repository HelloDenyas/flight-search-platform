"use client";

import { useState } from "react";

import { LoginForm } from "@/features/auth/components/LoginForm";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { FlightResults } from "@/features/flights/components/FlightResults";
import { FilterPanel } from "@/features/filters/components/FilterPanel";
import { useFilteredFlights } from "@/features/filters/hooks/useFilteredFlights";
import { SavedFlightsList } from "@/features/saved-flights/components/SavedFlightsList";
import { SearchForm } from "@/features/search/components/SearchForm";
import { useSearch } from "@/features/search/hooks/useSearch";
import { useAuthStore } from "@/store/auth-store";

export default function Home() {
  const search = useSearch();
  const filteredFlights = useFilteredFlights(search.results);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const clearError = useAuthStore((state) => state.clearError);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  const handleAuthModeChange = (mode: "login" | "register") => {
    clearError();
    setAuthMode(mode);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <section className="flex flex-col gap-3">
          <p className="text-sm font-medium text-blue-700">
            Flight search platform
          </p>
          <h1 className="text-3xl font-semibold tracking-normal text-slate-950">
            Search flights
          </h1>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          {isAuthenticated && user ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  Signed in as
                </p>
                <p className="text-base font-semibold text-slate-950">
                  {user.name}
                </p>
                <p className="text-sm text-slate-600">{user.email}</p>
              </div>
              <button
                type="button"
                className="h-10 rounded-md border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                onClick={logout}
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-[220px_1fr]">
              <div className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold text-slate-950">
                  Account
                </h2>
                <div className="flex rounded-md border border-slate-200 bg-slate-50 p-1">
                  <button
                    type="button"
                    className={`h-9 flex-1 rounded px-3 text-sm font-medium transition ${
                      authMode === "login"
                        ? "bg-white text-slate-950 shadow-sm"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                    onClick={() => handleAuthModeChange("login")}
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    className={`h-9 flex-1 rounded px-3 text-sm font-medium transition ${
                      authMode === "register"
                        ? "bg-white text-slate-950 shadow-sm"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                    onClick={() => handleAuthModeChange("register")}
                  >
                    Register
                  </button>
                </div>
              </div>

              {authMode === "login" ? (
                <LoginForm />
              ) : (
                <RegisterForm onSuccess={() => setAuthMode("login")} />
              )}
            </div>
          )}
        </section>

        <SearchForm search={search} />

        <FilterPanel disabled={!search.hasSearched || search.isLoading} />

        <FlightResults
          flights={filteredFlights}
          isLoading={search.isLoading}
          error={search.error}
          hasSearched={search.hasSearched}
        />

        <SavedFlightsList />
      </div>
    </main>
  );
}
