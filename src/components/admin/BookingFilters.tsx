"use client";

import { Search } from "lucide-react";
import { fieldClassName } from "@/components/ui/Input";

interface BookingFiltersProps {
  status: string;
  search: string;
  onStatusChange: (value: string) => void;
  onSearchChange: (value: string) => void;
}

const statuses = ["all", "pending", "approved", "rejected"];

export function BookingFilters({
  status,
  search,
  onStatusChange,
  onSearchChange,
}: BookingFiltersProps) {
  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex flex-wrap gap-2">
        {statuses.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onStatusChange(item)}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.24em] ${
              status === item
                ? "border-[rgba(201,168,76,0.45)] bg-[rgba(201,168,76,0.12)] text-[var(--color-gold-light)]"
                : "border-white/10 text-[var(--color-text-muted)]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <label className="relative block w-full xl:max-w-sm">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
        <input
          className={`${fieldClassName} pl-11 pt-0`}
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search bookings"
        />
      </label>
    </div>
  );
}
