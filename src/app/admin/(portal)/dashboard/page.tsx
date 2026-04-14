import Link from "next/link";
import { Sparkles } from "lucide-react";
import { RealtimeBadge } from "@/components/admin/RealtimeBadge";
import { StatsCards } from "@/components/admin/StatsCards";
import { StatusUpdateModal } from "@/components/admin/StatusUpdateModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { changeBookingStatus } from "@/lib/actions/admin.actions";
import { getBookings, getDashboardStats, getRecentActivity, getTimeSlotById, getVenueById } from "@/lib/data";
import { formatDateLabel, formatDateTimeLabel } from "@/lib/utils/date.utils";

export default async function AdminDashboardPage() {
  const [stats, bookings, activity] = await Promise.all([
    getDashboardStats(),
    getBookings(),
    getRecentActivity(),
  ]);

  const pendingBookings = bookings.filter((booking) => booking.status === "pending").slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Operations overview</p>
          <h1 className="display-title mt-3 text-5xl text-[var(--color-text)]">Admin Dashboard</h1>
        </div>
        <RealtimeBadge />
      </div>

      <StatsCards stats={stats} />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[32px] p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Pending queue</p>
              <h2 className="display-title mt-2 text-4xl text-[var(--color-text)]">Requests awaiting review</h2>
            </div>
            <Badge status="pending">{pendingBookings.length} pending</Badge>
          </div>
          <div className="mt-8 space-y-4">
            {pendingBookings.map((booking) => {
              const venue = getVenueById(booking.venueId);
              const slot = getTimeSlotById(booking.timeSlotId);

              return (
                <div key={booking.id} className="rounded-[28px] border border-white/8 bg-black/10 p-5">
                  <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold text-[var(--color-text)]">{booking.guestName}</h3>
                        <Badge status="pending">{booking.eventType}</Badge>
                      </div>
                      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                        {venue?.name} • {formatDateLabel(booking.bookingDate)} • {slot?.label}
                      </p>
                      <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                        Submitted {formatDateTimeLabel(booking.createdAt)}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <StatusUpdateModal bookingId={booking.id} status="approved" action={changeBookingStatus} />
                      <StatusUpdateModal bookingId={booking.id} status="rejected" action={changeBookingStatus} />
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/admin/bookings/${booking.id}`}>View</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="rounded-[32px] p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Recent activity</p>
          <h2 className="display-title mt-2 text-4xl text-[var(--color-text)]">Status timeline</h2>
          <div className="mt-8 space-y-5">
            {activity.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="flex size-11 items-center justify-center rounded-full border border-[rgba(201,168,76,0.35)] bg-[rgba(201,168,76,0.08)] text-sm text-[var(--color-gold-light)]">
                  {item.actor}
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text)]">
                    <span className="capitalize">{item.action}</span> <span className="font-mono">{item.bookingRef}</span>
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                    {formatDateTimeLabel(item.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[28px] border border-white/8 bg-black/10 p-5">
            <div className="flex items-center gap-3">
              <Sparkles className="size-5 text-[var(--color-gold-light)]" />
              <p className="text-sm text-[var(--color-text)]">Realtime dashboard is Supabase-ready</p>
            </div>
            <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)]">
              When `NEXT_PUBLIC_SUPABASE_URL` and keys are present, the admin view refreshes on live booking changes.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
