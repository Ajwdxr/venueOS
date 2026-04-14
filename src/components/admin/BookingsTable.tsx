"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDateLabel, formatDateTimeLabel } from "@/lib/utils/date.utils";
import type { Booking, TimeSlot, Venue } from "@/types";

interface BookingsTableProps {
  bookings: Booking[];
  venues: Venue[];
  timeSlots: TimeSlot[];
}

export function BookingsTable({ bookings, venues, timeSlots }: BookingsTableProps) {
  const venueMap = new Map(venues.map((venue) => [venue.id, venue]));
  const slotMap = new Map(timeSlots.map((slot) => [slot.id, slot]));

  return (
    <Card className="overflow-hidden rounded-[32px]">
      <div className="hidden grid-cols-[1.1fr_1fr_0.9fr_0.9fr_0.8fr_0.9fr] gap-4 border-b border-white/8 px-6 py-4 text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)] lg:grid">
        <span>Reference</span>
        <span>Guest</span>
        <span>Date</span>
        <span>Slot</span>
        <span>Status</span>
        <span>Actions</span>
      </div>
      <div className="divide-y divide-white/6">
        {bookings.map((booking) => {
          const venue = venueMap.get(booking.venueId);
          const slot = slotMap.get(booking.timeSlotId);

          return (
            <div key={booking.id} className="grid gap-4 px-6 py-5 lg:grid-cols-[1.1fr_1fr_0.9fr_0.9fr_0.8fr_0.9fr] lg:items-center">
              <div>
                <p className="font-mono text-sm text-[var(--color-text)]">{booking.bookingRef}</p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">{venue?.name ?? "Unknown venue"}</p>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text)]">{booking.guestName}</p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">{booking.guestEmail}</p>
              </div>
              <div>
                <p className="text-sm text-[var(--color-text)]">{formatDateLabel(booking.bookingDate)}</p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">{formatDateTimeLabel(booking.createdAt)}</p>
              </div>
              <p className="text-sm text-[var(--color-text)]">{slot?.label ?? "Unknown slot"}</p>
              <div>
                <Badge status={booking.status}>{booking.status}</Badge>
              </div>
              <div className="flex gap-2">
                <Link
                  href={`/admin/bookings/${booking.id}`}
                  className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                >
                  View details
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
