import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { currency } from "@/lib/utils/date.utils";
import type { Venue } from "@/types";

export function BookingCTA({ venue }: { venue: Venue }) {
  return (
    <Card className="sticky top-28 rounded-[32px] p-6">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Booking summary</p>
      <h3 className="display-title mt-4 text-4xl text-[var(--color-text)]">{venue.name}</h3>
      <div className="mt-6 space-y-4 rounded-[28px] border border-white/8 bg-black/10 p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[var(--color-text-muted)]">Starting hourly</span>
          <span className="text-lg font-semibold text-[var(--color-text)]">{currency(venue.pricePerHour)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-[var(--color-text-muted)]">Full day</span>
          <span className="text-lg font-semibold text-[var(--color-text)]">{currency(venue.priceFullDay)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-[var(--color-text-muted)]">Capacity</span>
          <span className="text-lg font-semibold text-[var(--color-text)]">{venue.capacity} guests</span>
        </div>
      </div>
      <Button asChild size="lg" className="mt-6 w-full">
        <Link href={`/booking?venue=${venue.slug}`}>Check Availability</Link>
      </Button>
    </Card>
  );
}
