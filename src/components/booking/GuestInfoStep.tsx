"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { fieldClassName } from "@/components/ui/Input";
import type { BookingFormValues } from "@/types";

interface StepProps {
  register: UseFormRegister<BookingFormValues>;
  errors: FieldErrors<BookingFormValues>;
}

export function GuestInfoStep({ register, errors }: StepProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Input label="Full Name" {...register("guestName")} error={errors.guestName?.message} />
      <Input label="Email Address" type="email" {...register("guestEmail")} error={errors.guestEmail?.message} />
      <Input label="Phone Number" {...register("guestPhone")} error={errors.guestPhone?.message} />
      <Input label="Organization (Optional)" {...register("organization")} error={errors.organization?.message} />
      <div className="md:col-span-2">
        <Input label="Event Name" {...register("eventName")} error={errors.eventName?.message} />
      </div>
      <label className="relative block">
        <select className={`${fieldClassName} appearance-none pt-5`} defaultValue="" {...register("eventType")}>
          <option value="" disabled>
            Select event type
          </option>
          <option value="wedding">Wedding</option>
          <option value="corporate">Corporate</option>
          <option value="birthday">Birthday</option>
          <option value="conference">Conference</option>
          <option value="other">Other</option>
        </select>
        <span className="pointer-events-none absolute left-4 top-2 text-xs text-[var(--color-gold)]">Event Type</span>
        {errors.eventType?.message ? (
          <span className="mt-2 block text-xs text-[var(--color-rejected)]">{errors.eventType.message}</span>
        ) : null}
      </label>
      <Input
        label="Expected Guests"
        type="number"
        min={1}
        {...register("expectedGuests", { valueAsNumber: true })}
        error={errors.expectedGuests?.message}
      />
      <label className="relative block md:col-span-2">
        <textarea
          className={`${fieldClassName} min-h-32 resize-none rounded-[28px] pt-7`}
          placeholder="Special Requests"
          {...register("specialRequests")}
        />
        <span className="pointer-events-none absolute left-4 top-2 text-xs text-[var(--color-gold)]">
          Special Requests
        </span>
      </label>
    </div>
  );
}
