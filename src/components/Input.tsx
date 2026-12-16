"use client";

import { useId, type InputHTMLAttributes } from "react";

export function NumberField({
  label,
  helpText,
  error,
  suffix,
  className = "",
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
  helpText?: string;
  error?: string;
  suffix?: string;
}) {
  const id = useId();
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : helpText ? `${id}-help` : undefined}
          className={`h-11 w-full rounded-lg border bg-surface px-3 pr-12 text-ink outline-none transition-colors duration-300 placeholder:text-faint focus:border-link ${
            error ? "border-[#eb8e90]" : "border-input"
          }`}
          {...props}
        />
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-sm text-faint">
            {suffix}
          </span>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#ab6400]">
          {error}
        </p>
      ) : helpText ? (
        <p id={`${id}-help`} className="text-xs text-faint">
          {helpText}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  label,
  helpText,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  helpText?: string;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <select
        id={id}
        className="h-11 w-full rounded-lg border border-input bg-surface px-3 text-ink outline-none transition-colors duration-300 focus:border-link"
        {...props}
      >
        {children}
      </select>
      {helpText && <p className="text-xs text-faint">{helpText}</p>}
    </div>
  );
}
