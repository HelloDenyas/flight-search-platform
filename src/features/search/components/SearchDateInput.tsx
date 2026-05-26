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
      <span className="text-sm font-semibold text-slate-900">{label}</span>
      <input
        id={id}
        type="date"
        className="h-11 rounded-md border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        value={value}
        min={min}
        required={required}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
