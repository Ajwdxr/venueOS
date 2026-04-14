import Link from "next/link";
import { CheckCircle2, Download, Home, Search } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getBookingByRef, getTimeSlotById, getVenueById } from "@/lib/data";
import { formatDateLabel } from "@/lib/utils/date.utils";

export default async function BookingConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; email?: string }>;
}) {
  const { ref, email } = await searchParams;
  const booking = ref ? await getBookingByRef(ref, email) : null;
  const venue = booking ? getVenueById(booking.venueId) : null;
  const slot = booking ? getTimeSlotById(booking.timeSlotId) : null;

  return (
    <main className="section-shell py-16">
      <Card className="mx-auto max-w-4xl rounded-[40px] p-8 text-center sm:p-12">
        <div className="mx-auto flex size-24 items-center justify-center rounded-full border border-[rgba(201,168,76,0.35)] bg-[rgba(201,168,76,0.08)] text-[var(--color-gold-light)]">
          <CheckCircle2 className="size-12" />
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.28em] text-[var(--color-gold-light)]">Booking received</p>
        <h1 className="display-title mt-4 text-6xl text-[var(--color-text)]">Your request is in review</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[var(--color-text-muted)]">
          Our team will review your request within 24 hours and email you at {booking?.guestEmail ?? "your email"}.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <div className="rounded-full border border-[rgba(201,168,76,0.45)] bg-[rgba(201,168,76,0.08)] px-6 py-3 font-mono text-lg text-[var(--color-text)]">
            {booking?.bookingRef ?? ref ?? "VOS-REF"}
          </div>
          <Badge status="pending">Pending review</Badge>
        </div>

        {booking && venue && slot ? (
          <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
            <SummaryItem label="Venue" value={venue.name} />
            <SummaryItem label="Event" value={booking.eventName} />
            <SummaryItem label="Date" value={formatDateLabel(booking.bookingDate)} />
            <SummaryItem label="Time Slot" value={`${slot.label} (${slot.startTime} - ${slot.endTime})`} />
            <SummaryItem label="Guest Count" value={`${booking.expectedGuests}`} />
            <SummaryItem label="Contact" value={booking.guestEmail} />
          </div>
        ) : null}

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="secondary">
            <Link
              href={`/track?ref=${encodeURIComponent(booking?.bookingRef ?? ref ?? "")}&email=${encodeURIComponent(email ?? booking?.guestEmail ?? "")}`}
              className="inline-flex items-center gap-2"
            >
              <Search className="size-4" />
              Track Your Booking
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/" className="inline-flex items-center gap-2">
              <Home className="size-4" />
              Return Home
            </Link>
          </Button>
          <Button asChild>
            <a
              href={`/api/calendar?ref=${encodeURIComponent(booking?.bookingRef ?? ref ?? "")}&email=${encodeURIComponent(email ?? booking?.guestEmail ?? "")}`}
              className="inline-flex items-center gap-2"
            >
              <Download className="size-4" />
              Add to Calendar
            </a>
          </Button>
        </div>
      </Card>
    </main>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-black/10 p-4">
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">{label}</p>
      <p className="mt-2 text-sm text-[var(--color-text)]">{value}</p>
    </div>
  );
}
