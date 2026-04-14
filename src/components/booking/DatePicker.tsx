"use client";

import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import "react-day-picker/dist/style.css";

interface DatePickerProps {
  selected?: Date;
  onSelect: (date: Date | undefined) => void;
  disabledDates: Date[];
}

export function DatePicker({ selected, onSelect, disabledDates }: DatePickerProps) {
  return (
    <div className="[&_.rdp]:m-0 [&_.rdp-button:hover:not([disabled]):not(.rdp-selected)]:bg-white/6 [&_.rdp-caption_label]:text-base [&_.rdp-caption_label]:font-semibold [&_.rdp-caption_label]:text-[var(--color-text)] [&_.rdp-chevron]:fill-[var(--color-gold-light)] [&_.rdp-day]:text-[var(--color-text)] [&_.rdp-day_button]:size-11 [&_.rdp-day_button]:rounded-full [&_.rdp-day_button]:border [&_.rdp-day_button]:border-transparent [&_.rdp-day_button]:text-sm [&_.rdp-day_button]:transition [&_.rdp-disabled]:opacity-30 [&_.rdp-outside]:opacity-30 [&_.rdp-selected_.rdp-day_button]:border-[rgba(201,168,76,0.7)] [&_.rdp-selected_.rdp-day_button]:bg-[rgba(201,168,76,0.14)] [&_.rdp-selected_.rdp-day_button]:text-[var(--color-gold-light)] [&_.rdp-weekday]:text-[11px] [&_.rdp-weekday]:uppercase [&_.rdp-weekday]:tracking-[0.2em] [&_.rdp-weekday]:text-[var(--color-text-muted)]">
      <DayPicker
        mode="single"
        selected={selected}
        onSelect={onSelect}
        disabled={disabledDates}
        footer={
          selected ? (
            <p className="mt-4 text-sm text-[var(--color-text-muted)]">Selected: {format(selected, "PPP")}</p>
          ) : null
        }
      />
    </div>
  );
}
