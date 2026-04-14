"use server";

import { createBooking } from "@/lib/data";
import { bookingFormSchema } from "@/lib/validations/booking.schema";
import type { BookingFormValues } from "@/types";

export async function submitBookingRequest(values: BookingFormValues) {
  const parsed = bookingFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Please review the booking details and try again.",
    };
  }

  try {
    const booking = await createBooking(parsed.data);
    return { ok: true, ref: booking.bookingRef, id: booking.id };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Booking submission failed.",
    };
  }
}
