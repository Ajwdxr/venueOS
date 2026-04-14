import { NextResponse } from "next/server";
import { getBookingByRef, getTimeSlotById, getVenueById } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ref = searchParams.get("ref");
  const email = searchParams.get("email") ?? undefined;

  if (!ref) {
    return new NextResponse("Missing booking reference", { status: 400 });
  }

  const booking = await getBookingByRef(ref, email);

  if (!booking) {
    return new NextResponse("Booking not found", { status: 404 });
  }

  const venue = getVenueById(booking.venueId);
  const slot = getTimeSlotById(booking.timeSlotId);

  const date = booking.bookingDate.replaceAll("-", "");
  const start = `${date}T${(slot?.startTime ?? "09:00").replace(":", "")}00`;
  const end = `${date}T${(slot?.endTime ?? "23:00").replace(":", "")}00`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//VenueOS//EN",
    "BEGIN:VEVENT",
    `UID:${booking.id}@venueos`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z")}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${booking.eventName}`,
    `DESCRIPTION:Booking ${booking.bookingRef}`,
    `LOCATION:${venue?.address ?? venue?.name ?? "VenueOS"}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new NextResponse(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${booking.bookingRef}.ics"`,
    },
  });
}
