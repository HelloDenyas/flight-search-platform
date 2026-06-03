import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export function AppHeader() {
  return (
    <header className="rounded-lg border border-white/20 bg-white/10 p-5 shadow-xl shadow-purple-950/30 backdrop-blur-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-purple-300">
            Flight search platform
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-white sm:text-4xl">
            Flight search
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-2"
          >
            <Link
              href="/"
              className="rounded-md border border-purple-300/30 bg-white/5 px-4 py-2 text-sm font-semibold text-purple-100 transition hover:border-violet-300/60 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-violet-500/20"
            >
              Search
            </Link>
            <Link
              href="/saved"
              className="rounded-md border border-purple-300/30 bg-white/5 px-4 py-2 text-sm font-semibold text-purple-100 transition hover:border-violet-300/60 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-violet-500/20"
            >
              Saved
            </Link>
            <Link
              href="/assistant"
              className="rounded-md border border-purple-300/30 bg-white/5 px-4 py-2 text-sm font-semibold text-purple-100 transition hover:border-violet-300/60 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-violet-500/20"
            >
              Assistant
            </Link>
            <Link
              href="/settings"
              className="rounded-md border border-purple-300/30 bg-white/5 px-4 py-2 text-sm font-semibold text-purple-100 transition hover:border-violet-300/60 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-violet-500/20"
            >
              Settings
            </Link>
          </nav>

          <Show when="signed-in">
            <UserButton />
          </Show>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button
                type="button"
                className="rounded-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 hover:shadow-lg hover:shadow-violet-500/30"
              >
                Sign in
              </button>
            </SignInButton>
          </Show>
        </div>
      </div>
    </header>
  );
}
