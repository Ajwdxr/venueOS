import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z.string().email("Enter a valid admin email."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const bookingStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["approved", "rejected"]),
  adminNotes: z.string().min(2, "Please include a short note."),
});

export type AdminLoginSchema = z.infer<typeof adminLoginSchema>;
export type BookingStatusSchema = z.infer<typeof bookingStatusSchema>;
