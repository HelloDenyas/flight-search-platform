"use client";

import type { PaymentDetails } from "@/features/booking/types";

export type PaymentFormProps = {
  paymentDetails: PaymentDetails;
  isValid: boolean;
  isSubmitting: boolean;
  onChange: (paymentDetails: PaymentDetails) => void;
  onBack: () => void;
  onSubmit: () => void;
};

export function PaymentForm({
  paymentDetails,
  isValid,
  isSubmitting,
  onChange,
  onBack,
  onSubmit,
}: PaymentFormProps) {
  const updateField = (field: keyof PaymentDetails, value: string) => {
    onChange({
      ...paymentDetails,
      [field]: value,
    });
  };

  return (
    <div className="grid gap-4">
      <div className="rounded-md border border-fuchsia-300/40 bg-fuchsia-500/15 p-4 text-sm font-bold text-fuchsia-50 shadow-lg shadow-fuchsia-950/30">
        This is a demo — no real payment will be taken
      </div>

      <label className="flex flex-col gap-2 text-sm font-semibold text-purple-100">
        Cardholder name
        <input
          className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40"
          value={paymentDetails.cardholderName}
          onChange={(event) => updateField("cardholderName", event.target.value)}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-semibold text-purple-100">
        Card number
        <input
          className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40"
          inputMode="numeric"
          placeholder="4242 4242 4242 4242"
          value={paymentDetails.cardNumber}
          onChange={(event) => updateField("cardNumber", event.target.value)}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-semibold text-purple-100">
          Expiry
          <input
            className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40"
            placeholder="12/30"
            value={paymentDetails.expiry}
            onChange={(event) => updateField("expiry", event.target.value)}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-purple-100">
          CVC
          <input
            className="h-11 rounded-md border border-violet-200/30 bg-purple-950/60 px-3 text-sm text-white outline-none transition focus:border-violet-200 focus:ring-2 focus:ring-violet-400/40"
            inputMode="numeric"
            value={paymentDetails.cvc}
            onChange={(event) => updateField("cvc", event.target.value)}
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
          disabled={!isValid || isSubmitting}
          type="button"
          onClick={onSubmit}
        >
          {isSubmitting ? "Confirming..." : "Confirm booking"}
        </button>
      </div>
    </div>
  );
}
