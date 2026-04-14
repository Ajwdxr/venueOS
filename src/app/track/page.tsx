import { Search } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getBookingByRef, getTimeSlotById, getVenueById } from "@/lib/data";
import { formatDateLabel } from "@/lib/utils/date.utils";

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; email?: string }>;
}) {
  const { ref, email } = await searchParams;
  const booking = ref && email ? await getBookingByRef(ref, email) : null;
  const venue = booking ? getVenueById(booking.venueId) : null;
  const slot = booking ? getTimeSlotById(booking.timeSlotId) : null;

  return (
    <main className="section-shell py-16">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="rounded-[36px] p-8">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Track booking</p>
          <h1 className="display-title mt-4 text-5xl text-[var(--color-text)]">Find your request</h1>
          <form className="mt-8 space-y-4" method="get">
            <input
              name="ref"
              defaultValue={ref}
              placeholder="Booking reference"
              className="h-14 w-full rounded-3xl border border-[var(--color-border)] bg-white/5 px-4 text-sm text-[var(--color-text)] outline-none focus:border-[rgba(201,168,76,0.8)]"
            />
            <input
              name="email"
              defaultValue={email}
              type="email"
              placeholder="Booking email"
              className="h-14 w-full rounded-3xl border border-[var(--color-border)] bg-white/5 px-4 text-sm text-[var(--color-text)] outline-none focus:border-[rgba(201,168,76,0.8)]"
            />
            <Button type="submit" className="w-full">
              <Search className="size-4" />
              Check Status
            </Button>
          </form>
        </Card>

        <Card className="rounded-[36px] p-8">
          {booking && venue && slot ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-sm text-[var(--color-text-muted)]">{booking.bookingRef}</p>
                  <h2 className="display-title mt-2 text-4xl text-[var(--color-text)]">{booking.eventName}</h2>
                </div>
                <Badge status={booking.status}>{booking.status}</Badge>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <InfoItem label="Venue" value={venue.name} />
                <InfoItem label="Date" value={formatDateLabel(booking.bookingDate)} />
                <InfoItem label="Time Slot" value={slot.label} />
                <InfoItem label="Guest Count" value={`${booking.expectedGuests}`} />
                <InfoItem label="Guest" value={booking.guestName} />
                <InfoItem label="Contact" value={booking.guestEmail} />
              </div>
              {booking.adminNotes ? (
                <div className="mt-6 rounded-[24px] border border-white/8 bg-black/10 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-gold-light)]">Admin notes</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">{booking.adminNotes}</p>
                </div>
              ) : null}
            </>
          ) : (
            <div className="flex h-full min-h-72 items-center justify-center text-center">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-[var(--color-gold-light)]">Ready when you are</p>
                <h2 className="display-title mt-4 text-4xl text-[var(--color-text)]">Enter a reference and matching email</h2>
                <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)]">
                  We’ll show the latest review status and any notes left by the admin team.
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </main>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-black/10 p-4">
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">{label}</p>
      <p className="mt-2 text-sm text-[var(--color-text)]">{value}</p>
    </div>
  );
}
