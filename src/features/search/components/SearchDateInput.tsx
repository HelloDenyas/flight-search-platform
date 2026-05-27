"use client";

export type SearchDateInputProps = {
  id: string;
  label: string;
  value: string;
  min?: string;
  required?: boolean;
  onChange: (value: string) => void;
};

export function SearchDateInput({
  id,
  label,
  value,
  min,
  required = false,
  onChange,
}: SearchDateInputProps) {
  return (
    <label className="flex flex-col gap-2" htmlFor={id}>
      <span className="text-sm font-semibold text-purple-100">{label}</span>
      <input
        id={id}
        type="date"
        className="h-11 rounded-md border border-white/20 bg-purple-950/40 px-3 text-sm text-white outline-none transition [color-scheme:dark] focus:border-violet-300 focus:ring-2 focus:ring-violet-400/30"
        value={value}
        min={min}
        required={required}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
