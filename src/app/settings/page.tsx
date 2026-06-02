"use client";

import { AppHeader } from "@/components/layout/AppHeader";
import { appThemes, useTheme } from "@/components/theme/ThemeProvider";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <main className="min-h-screen px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <AppHeader />

        <section className="rounded-lg border border-white/25 bg-white/15 p-5 shadow-xl shadow-purple-950/40 backdrop-blur-md">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
                Preferences
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">Settings</h2>
            </div>
            <p className="max-w-md text-sm font-medium text-purple-200">
              Choose the visual style for the travel console. More settings can
              plug in here as the app grows.
            </p>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
            <div className="rounded-lg border border-white/15 bg-white/10 p-4">
              <h3 className="text-lg font-semibold text-white">
                Basic settings
              </h3>
              <div className="mt-4 grid gap-3">
                <label className="grid gap-2 text-sm font-semibold text-purple-100">
                  Default cabin
                  <select className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40">
                    <option>Economy</option>
                    <option>Premium economy</option>
                    <option>Business</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-semibold text-purple-100">
                  Price display
                  <select className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40">
                    <option>Total price</option>
                    <option>Per passenger</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="rounded-lg border border-white/15 bg-white/10 p-4">
              <h3 className="text-lg font-semibold text-white">Theme</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {appThemes.map((option) => (
                  <button
                    type="button"
                    className={`rounded-lg border p-4 text-left transition hover:shadow-lg ${
                      theme === option.id
                        ? "border-violet-200 bg-white/20 shadow-lg shadow-violet-500/20"
                        : "border-white/15 bg-white/5 hover:border-violet-200/60 hover:bg-white/10"
                    }`}
                    key={option.id}
                    onClick={() => setTheme(option.id)}
                  >
                    <span className="block text-base font-bold text-white">
                      {option.name}
                    </span>
                    <span className="mt-1 block text-sm font-medium text-purple-200">
                      {option.description}
                    </span>
                    <span className="mt-4 flex h-12 overflow-hidden rounded-md border border-white/20">
                      <span
                        className={`flex-1 ${
                          option.id === "night-sky"
                            ? "bg-purple-950"
                            : "bg-orange-500"
                        }`}
                      />
                      <span
                        className={`flex-1 ${
                          option.id === "night-sky"
                            ? "bg-violet-500"
                            : "bg-amber-200"
                        }`}
                      />
                      <span
                        className={`flex-1 ${
                          option.id === "night-sky"
                            ? "bg-indigo-950"
                            : "bg-white"
                        }`}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
