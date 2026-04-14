import { addDays, isBefore, isValid, parseISO, startOfDay } from "date-fns";
import { z } from "zod";

const minimumBookingDate = addDays(startOfDay(new Date()), 3);

export const bookingFormSchema = z.object({
  venueSlug: z.string().min(1),
  bookingDate: z
    .string()
    .refine((value) => {
      const parsed = parseISO(value);
      return isValid(parsed) && !isBefore(parsed, minimumBookingDate);
    }, "Bookings must be made at least 3 days in advance."),
  timeSlotId: z.string().min(1, "Please choose a time slot."),
  durationType: z.enum(["half_day", "full_day"]),
  guestName: z
    .string()
    .min(2, "Full name must be at least 2 characters.")
    .regex(/^[A-Za-z\s'.-]+$/, "Use letters and standard punctuation only."),
  guestEmail: z.string().email("Enter a valid email address."),
  guestPhone: z
    .string()
    .min(10, "Phone number must be at least 10 digits.")
    .regex(/^[0-9+\-\s()]+$/, "Phone number can only include digits and standard formatting."),
  organization: z.string().optional(),
  eventName: z.string().min(3).max(100),
  eventType: z.enum(["wedding", "corporate", "birthday", "conference", "other"]),
  expectedGuests: z.number().int().min(1).max(2000),
  specialRequests: z.string().max(500).optional(),
  termsAccepted: z.boolean().refine((value) => value, {
    message: "You must acknowledge the terms to continue.",
  }),
});

export type BookingFormSchema = z.infer<typeof bookingFormSchema>;
