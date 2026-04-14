import { isSameMonth } from "date-fns";
import { sampleActivity, sampleBookings } from "@/lib/constants/demo-bookings";
import { timeSlots } from "@/lib/constants/time-slots";
import { venues } from "@/lib/constants/venue";
import { createSupabaseAdminClient, hasSupabaseEnv } from "@/lib/supabase/server";
import { generateBookingRef } from "@/lib/utils/booking-ref";
import { estimateSlotPrice } from "@/lib/utils/pricing";
import type {
  ActivityItem,
  Booking,
  BookingFormValues,
  BookingStatus,
  DashboardStats,
} from "@/types";

declare global {
  var __venueosBookings: Booking[] | undefined;
  var __venueosActivity: ActivityItem[] | undefined;
}

function getStore() {
  if (!globalThis.__venueosBookings) {
    globalThis.__venueosBookings = structuredClone(sampleBookings);
  }

  if (!globalThis.__venueosActivity) {
    globalThis.__venueosActivity = structuredClone(sampleActivity);
  }

  return {
    bookings: globalThis.__venueosBookings,
    activity: globalThis.__venueosActivity,
  };
}

export function getTimeSlots() {
  return timeSlots;
}

export function getVenues() {
  return venues.filter((venue) => venue.isActive);
}

export function getVenueBySlug(slug: string) {
  return venues.find((venue) => venue.slug === slug) ?? null;
}

export function getVenueById(id: string) {
  return venues.find((venue) => venue.id === id) ?? null;
}

export function getTimeSlotById(id: string) {
  return timeSlots.find((slot) => slot.id === id) ?? null;
}

export async function getBookings() {
  if (!hasSupabaseEnv) {
    return getStore().bookings;
  }

  const client = createSupabaseAdminClient();

  if (!client) {
    return getStore().bookings;
  }

  const { data } = await client.from("bookings").select("*").order("created_at", { ascending: false });
  return (data ?? []).map(mapSupabaseBooking);
}

export async function getBookingById(id: string) {
  const bookings = await getBookings();
  return bookings.find((booking) => booking.id === id) ?? null;
}

export async function getBookingByRef(bookingRef: string, email?: string) {
  const bookings = await getBookings();

  return (
    bookings.find(
      (booking) =>
        booking.bookingRef.toLowerCase() === bookingRef.toLowerCase() &&
        (!email || booking.guestEmail.toLowerCase() === email.toLowerCase()),
    ) ?? null
  );
}

export async function getBlockedDatesForVenue(venueId: string) {
  const bookings = await getBookings();
  return bookings
    .filter((booking) => booking.venueId === venueId && booking.status !== "rejected")
    .map((booking) => booking.bookingDate);
}

export async function createBooking(values: BookingFormValues) {
  const venue = getVenueBySlug(values.venueSlug);
  const slot = getTimeSlotById(values.timeSlotId);

  if (!venue || !slot) {
    throw new Error("Selected venue or time slot could not be resolved.");
  }

  const estimatedPrice = estimateSlotPrice(venue, slot);

  if (hasSupabaseEnv) {
    const client = createSupabaseAdminClient();

    if (client) {
      const existing = await getBookings();
      const bookingRef = generateBookingRef(existing.length + 1);
      const payload = {
        booking_ref: bookingRef,
        venue_id: venue.id,
        guest_name: values.guestName,
        guest_email: values.guestEmail,
        guest_phone: values.guestPhone,
        organization: values.organization || null,
        event_name: values.eventName,
        event_type: values.eventType,
        expected_guests: values.expectedGuests,
        special_requests: values.specialRequests || null,
        booking_date: values.bookingDate,
        time_slot_id: values.timeSlotId,
        duration_type: values.durationType,
        status: "pending",
      };

      const { data, error } = await client.from("bookings").insert(payload).select("*").single();

      if (error) {
        throw new Error(error.message);
      }

      return mapSupabaseBooking(data, estimatedPrice);
    }
  }

  const store = getStore();
  const booking: Booking = {
    id: crypto.randomUUID(),
    bookingRef: generateBookingRef(store.bookings.length + 1),
    venueId: venue.id,
    guestName: values.guestName,
    guestEmail: values.guestEmail,
    guestPhone: values.guestPhone,
    organization: values.organization,
    eventName: values.eventName,
    eventType: values.eventType,
    expectedGuests: values.expectedGuests,
    specialRequests: values.specialRequests,
    bookingDate: values.bookingDate,
    timeSlotId: values.timeSlotId,
    durationType: values.durationType,
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    estimatedPrice,
  };

  store.bookings.unshift(booking);
  store.activity.unshift({
    id: crypto.randomUUID(),
    actor: "SYS",
    action: "created",
    bookingRef: booking.bookingRef,
    timestamp: booking.createdAt,
  });

  return booking;
}

export async function updateBookingStatus(id: string, status: BookingStatus, adminNotes: string) {
  const client = createSupabaseAdminClient();
  const reviewedAt = new Date().toISOString();
  const reviewedBy = "ADM";

  if (hasSupabaseEnv && client) {
    const { data, error } = await client
      .from("bookings")
      .update({
        status,
        admin_notes: adminNotes,
        reviewed_at: reviewedAt,
        reviewed_by: reviewedBy,
        updated_at: reviewedAt,
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return mapSupabaseBooking(data);
  }

  const store = getStore();
  const index = store.bookings.findIndex((booking) => booking.id === id);

  if (index === -1) {
    throw new Error("Booking not found.");
  }

  store.bookings[index] = {
    ...store.bookings[index],
    status,
    adminNotes,
    reviewedAt,
    reviewedBy,
    updatedAt: reviewedAt,
  };

  store.activity.unshift({
    id: crypto.randomUUID(),
    actor: reviewedBy,
    action: status,
    bookingRef: store.bookings[index].bookingRef,
    timestamp: reviewedAt,
  });

  return store.bookings[index];
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const bookings = await getBookings();
  const now = new Date();

  return {
    totalBookings: bookings.length,
    pendingCount: bookings.filter((booking) => booking.status === "pending").length,
    approvedThisMonth: bookings.filter(
      (booking) =>
        booking.status === "approved" &&
        booking.reviewedAt &&
        isSameMonth(new Date(booking.reviewedAt), now),
    ).length,
    revenueEstimate: bookings
      .filter((booking) => booking.status === "approved")
      .reduce((sum, booking) => sum + booking.estimatedPrice, 0),
  };
}

export async function getRecentActivity() {
  return getStore().activity.slice(0, 8);
}

function mapSupabaseBooking(data: Record<string, unknown>, estimatedPrice?: number): Booking {
  const slot = getTimeSlotById(String(data.time_slot_id ?? ""));
  const venue = getVenueById(String(data.venue_id ?? ""));

  return {
    id: String(data.id),
    bookingRef: String(data.booking_ref),
    venueId: String(data.venue_id),
    guestName: String(data.guest_name),
    guestEmail: String(data.guest_email),
    guestPhone: String(data.guest_phone),
    organization: (data.organization as string | null) ?? undefined,
    eventName: String(data.event_name),
    eventType: String(data.event_type) as Booking["eventType"],
    expectedGuests: Number(data.expected_guests),
    specialRequests: (data.special_requests as string | null) ?? undefined,
    bookingDate: String(data.booking_date),
    timeSlotId: String(data.time_slot_id),
    durationType: String(data.duration_type) as Booking["durationType"],
    status: String(data.status) as BookingStatus,
    adminNotes: (data.admin_notes as string | null) ?? undefined,
    reviewedAt: (data.reviewed_at as string | null) ?? undefined,
    reviewedBy: (data.reviewed_by as string | null) ?? undefined,
    createdAt: String(data.created_at ?? new Date().toISOString()),
    updatedAt: String(data.updated_at ?? new Date().toISOString()),
    estimatedPrice:
      estimatedPrice ??
      (slot && venue ? estimateSlotPrice(venue, slot) : Number(data.estimated_price ?? 0)),
  };
}
