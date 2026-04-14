import { notFound } from "next/navigation";
import { StatusUpdateModal } from "@/components/admin/StatusUpdateModal";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { changeBookingStatus } from "@/lib/actions/admin.actions";
import { getBookingById, getTimeSlotById, getVenueById } from "@/lib/data";
import { formatDateLabel, formatDateTimeLabel } from "@/lib/utils/date.utils";

export default async function AdminBookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const booking = await getBookingById(id);

  if (!booking) {
    notFound();
  }

  const venue = getVenueById(booking.venueId);
  const slot = getTimeSlotById(booking.timeSlotId);

  return (
    <div className="space-y-6">
      <Card className="rounded-[32px] p-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="font-mono text-sm text-[var(--color-text-muted)]">{booking.bookingRef}</p>
            <h1 className="display-title mt-3 text-5xl text-[var(--color-text)]">{booking.eventName}</h1>
          </div>
          <Badge status={booking.status}>{booking.status}</Badge>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <Card className="rounded-[32px] p-6">
          <h2 className="display-title text-4xl text-[var(--color-text)]">Booking details</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <DetailItem label="Guest Name" value={booking.guestName} />
            <DetailItem label="Guest Email" value={booking.guestEmail} />
            <DetailItem label="Phone" value={booking.guestPhone} />
            <DetailItem label="Organization" value={booking.organization || "Not provided"} />
            <DetailItem label="Venue" value={venue?.name ?? "Unknown venue"} />
            <DetailItem label="Date" value={formatDateLabel(booking.bookingDate)} />
            <DetailItem label="Time Slot" value={slot?.label ?? "Unknown slot"} />
            <DetailItem label="Guests" value={`${booking.expectedGuests}`} />
            <DetailItem label="Submitted" value={formatDateTimeLabel(booking.createdAt)} />
            <DetailItem label="Reviewed" value={booking.reviewedAt ? formatDateTimeLabel(booking.reviewedAt) : "Pending"} />
          </div>
          {booking.specialRequests ? (
            <div className="mt-6 rounded-[24px] border border-white/8 bg-black/10 p-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-gold-light)]">Special requests</p>
              <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">{booking.specialRequests}</p>
            </div>
          ) : null}
        </Card>

        <div className="space-y-6">
          <Card className="rounded-[32px] p-6">
            <h2 className="display-title text-4xl text-[var(--color-text)]">Update status</h2>
            <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)]">
              Admin notes appear in the guest tracker and help communicate approval or rejection clearly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <StatusUpdateModal bookingId={booking.id} status="approved" action={changeBookingStatus} />
              <StatusUpdateModal bookingId={booking.id} status="rejected" action={changeBookingStatus} />
            </div>
          </Card>

          <Card className="rounded-[32px] p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-gold-light)]">Email preview</p>
            <div className="mt-4 rounded-[24px] border border-white/8 bg-black/10 p-4">
              <p className="text-sm text-[var(--color-text)]">Subject: Update on {booking.bookingRef}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)]">
                Hello {booking.guestName}, your booking request for {venue?.name ?? "the selected venue"} on{" "}
                {formatDateLabel(booking.bookingDate)} is currently <span className="capitalize">{booking.status}</span>.
                {booking.adminNotes ? ` Note: ${booking.adminNotes}` : ""}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-black/10 p-4">
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">{label}</p>
      <p className="mt-2 text-sm text-[var(--color-text)]">{value}</p>
    </div>
  );
}
