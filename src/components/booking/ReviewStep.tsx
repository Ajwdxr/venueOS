import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { currency, formatDateLabel } from "@/lib/utils/date.utils";
import type { TimeSlot, Venue } from "@/types";

interface ReviewStepProps {
  venue: Venue;
  slot?: TimeSlot | null;
  values: {
    bookingDate: string;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    eventName: string;
    eventType: string;
    expectedGuests: number;
    organization?: string;
  };
  estimatedPrice: number;
}

export function ReviewStep({ venue, slot, values, estimatedPrice }: ReviewStepProps) {
  return (
    <Card className="rounded-[30px] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Booking review</p>
          <h3 className="display-title mt-2 text-4xl text-[var(--color-text)]">{venue.name}</h3>
        </div>
        <Badge status="pending">Pending review</Badge>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <ReviewItem label="Date" value={values.bookingDate ? formatDateLabel(values.bookingDate) : "Choose a date"} />
        <ReviewItem label="Time Slot" value={slot ? `${slot.label} (${slot.startTime} - ${slot.endTime})` : "Choose a slot"} />
        <ReviewItem label="Guest" value={values.guestName || "Add contact details"} />
        <ReviewItem label="Email" value={values.guestEmail || "Add contact details"} />
        <ReviewItem label="Phone" value={values.guestPhone || "Add contact details"} />
        <ReviewItem label="Organization" value={values.organization || "Not provided"} />
        <ReviewItem label="Event" value={values.eventName || "Add event name"} />
        <ReviewItem label="Type" value={values.eventType || "Select type"} />
        <ReviewItem label="Guests" value={values.expectedGuests ? String(values.expectedGuests) : "Set guest count"} />
        <ReviewItem label="Estimate" value={currency(estimatedPrice)} />
      </div>
    </Card>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-black/10 p-4">
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">{label}</p>
      <p className="mt-2 text-sm text-[var(--color-text)]">{value}</p>
    </div>
  );
}
