"use client";

import { CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { currency } from "@/lib/utils/date.utils";
import { cn } from "@/lib/utils/cn";
import type { TimeSlot } from "@/types";

interface TimeSlotSelectorProps {
  value?: string;
  slots: (TimeSlot & { price: number })[];
  onChange: (value: string, durationType: TimeSlot["durationType"]) => void;
}

export function TimeSlotSelector({ value, slots, onChange }: TimeSlotSelectorProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {slots.map((slot) => {
        const active = slot.id === value;

        return (
          <button key={slot.id} type="button" onClick={() => onChange(slot.id, slot.durationType)} className="text-left">
            <Card
              className={cn(
                "rounded-[28px] border p-5",
                active
                  ? "gold-ring border-[rgba(201,168,76,0.55)]"
                  : "border-white/8 hover:border-[rgba(201,168,76,0.25)]",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-lg font-semibold text-[var(--color-text)]">{slot.label}</h4>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                    {slot.startTime} - {slot.endTime}
                  </p>
                </div>
                {active ? <CheckCircle2 className="size-5 text-[var(--color-gold-light)]" /> : null}
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                  {slot.durationType === "full_day" ? "Full day" : `${slot.durationHours} hours`}
                </span>
                <span className="text-lg font-semibold text-[var(--color-text)]">{currency(slot.price)}</span>
              </div>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
