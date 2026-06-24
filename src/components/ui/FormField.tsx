"use client";

import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  name: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  options?: { label: string; value: string }[];
  placeholder?: string;
}

export function FormField({
  label,
  name,
  type = "text",
  required = false,
  error,
  value,
  onChange,
  onBlur,
  options,
  placeholder,
}: FormFieldProps) {
  const baseStyles =
    "w-full border-b-2 border-gray-200 bg-transparent py-3 px-0 font-body text-brand-navy-dark placeholder:text-gray-400 transition-colors duration-300 focus:border-brand-yellow focus:outline-none";

  return (
    <div className="relative">
      <label
        htmlFor={name}
        className="mb-1 block font-body text-xs uppercase tracking-[0.15em] text-gray-600"
      >
        {label}
        {required && <span className="text-brand-yellow ml-1">*</span>}
      </label>
      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          rows={4}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          className={cn(baseStyles, "resize-none")}
        />
      ) : type === "select" ? (
        <select
          id={name}
          name={name}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          className={cn(baseStyles, "cursor-pointer")}
        >
          <option value="">{placeholder || "Select..."}</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          className={baseStyles}
        />
      )}
      {error && (
        <p className="mt-1 font-body text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}
