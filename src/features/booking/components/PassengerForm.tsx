"use client";

import type { PassengerDetails } from "@/features/booking/types";

export type PassengerFormProps = {
  passengerDetails: PassengerDetails;
  isValid: boolean;
  onChange: (passengerDetails: PassengerDetails) => void;
  onBack: () => void;
  onNext: () => void;
};

export function PassengerForm({
  passengerDetails,
  isValid,
  onChange,
  onBack,
  onNext,
}: PassengerFormProps) {
  const updateField = (field: keyof PassengerDetails, value: string) => {
    onChange({
      ...passengerDetails,
      [field]: value,
    });
  };

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-semibold text-purple-100">
          First name
          <input
            className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40"
            value={passengerDetails.firstName}
            onChange={(event) => updateField("firstName", event.target.value)}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-purple-100">
          Last name
          <input
            className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40"
            value={passengerDetails.lastName}
            onChange={(event) => updateField("lastName", event.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-semibold text-purple-100">
          Email
          <input
            className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40"
            type="email"
            value={passengerDetails.email}
            onChange={(event) => updateField("email", event.target.value)}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-purple-100">
          Phone optional
          <input
            className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40"
            value={passengerDetails.phone}
            onChange={(event) => updateField("phone", event.target.value)}
          />
        </label>
      </div>

      <div className="flex flex-wrap justify-between gap-3 pt-2">
        <button
          className="h-11 rounded-md border border-violet-300/40 bg-white/10 px-4 text-sm font-semibold text-violet-100 transition hover:bg-white/15"
          type="button"
          onClick={onBack}
        >
          Back
        </button>
        <button
          className="h-11 rounded-md bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 text-sm font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
          disabled={!isValid}
          type="button"
          onClick={onNext}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
