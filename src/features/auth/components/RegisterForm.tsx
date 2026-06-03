"use client";

import type { FormEvent } from "react";
import { useState } from "react";

import { useAuthStore } from "@/store/auth-store";

export type RegisterFormProps = {
  onSuccess?: () => void;
};

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const register = useAuthStore((state) => state.register);
  const clearError = useAuthStore((state) => state.clearError);
  const isLoading = useAuthStore((state) => state.isLoading);
  const storeError = useAuthStore((state) => state.error);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const error = localError ?? storeError;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }

    setLocalError(null);
    await register(name, email, password);

    if (useAuthStore.getState().isAuthenticated) {
      onSuccess?.();
    }
  };

  const handleInputChange = () => {
    setLocalError(null);
    clearError();
  };

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
        Name
        <input
          className="h-10 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          value={name}
          required
          onChange={(event) => {
            handleInputChange();
            setName(event.target.value);
          }}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
        Email
        <input
          type="email"
          className="h-10 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          value={email}
          required
          onChange={(event) => {
            handleInputChange();
            setEmail(event.target.value);
          }}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
        Password
        <input
          type="password"
          className="h-10 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          value={password}
          required
          onChange={(event) => {
            handleInputChange();
            setPassword(event.target.value);
          }}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
        Confirm password
        <input
          type="password"
          className="h-10 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          value={confirmPassword}
          required
          onChange={(event) => {
            handleInputChange();
            setConfirmPassword(event.target.value);
          }}
        />
      </label>

      {error && !isAuthenticated ? (
        <p className="text-sm text-red-600" aria-live="polite">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="h-10 rounded-md bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        disabled={isLoading}
      >
        {isLoading ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
