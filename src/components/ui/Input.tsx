"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

export const fieldClassName =
  "peer h-14 w-full rounded-3xl border border-[var(--color-border)] bg-white/5 px-4 pt-5 text-sm text-[var(--color-text)] outline-none placeholder:text-transparent focus:border-[rgba(201,168,76,0.8)] focus:bg-white/8 focus:ring-4 focus:ring-[rgba(201,168,76,0.12)]";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    return (
      <label htmlFor={inputId} className="relative block">
        <input
          ref={ref}
          id={inputId}
          placeholder={label}
          className={cn(fieldClassName, className)}
          {...props}
        />
        <span className="pointer-events-none absolute left-4 top-4 text-sm text-[var(--color-text-muted)] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-[var(--color-gold)] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
          {label}
        </span>
        {error ? <span className="mt-2 block text-xs text-[var(--color-rejected)]">{error}</span> : null}
      </label>
    );
  },
);

Input.displayName = "Input";
