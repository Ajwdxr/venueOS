import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import type { BookingStatus } from "@/types";

interface BadgeProps {
  status?: BookingStatus | "live" | "neutral";
  children: ReactNode;
  className?: string;
}

const tones = {
  pending: "border-[rgba(243,156,18,0.35)] bg-[rgba(243,156,18,0.12)] text-[var(--color-pending)]",
  approved: "border-[rgba(46,204,113,0.35)] bg-[rgba(46,204,113,0.12)] text-[var(--color-success)]",
  rejected: "border-[rgba(231,76,60,0.35)] bg-[rgba(231,76,60,0.12)] text-[var(--color-rejected)]",
  live: "border-[rgba(201,168,76,0.35)] bg-[rgba(201,168,76,0.12)] text-[var(--color-gold-light)]",
  neutral: "border-white/10 bg-white/6 text-[var(--color-text-muted)]",
} as const;

export function Badge({ status = "neutral", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em]",
        tones[status],
        className,
      )}
    >
      {children}
    </span>
  );
}
