import { BookingsManager } from "@/components/admin/BookingsManager";
import { Card } from "@/components/ui/Card";
import { getBookings, getTimeSlots, getVenues } from "@/lib/data";

export default async function AdminBookingsPage() {
  const [bookings, venues, timeSlots] = await Promise.all([getBookings(), getVenues(), getTimeSlots()]);

  return (
    <div className="space-y-6">
      <Card className="rounded-[32px] p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Bookings management</p>
        <h1 className="display-title mt-3 text-5xl text-[var(--color-text)]">All booking requests</h1>
      </Card>
      <BookingsManager bookings={bookings} venues={venues} timeSlots={timeSlots} />
    </div>
  );
}
