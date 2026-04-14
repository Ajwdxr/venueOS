import { BookingForm } from "@/components/booking/BookingForm";
import { submitBookingRequest } from "@/lib/actions/booking.actions";
import { getBlockedDatesForVenue, getTimeSlots, getVenueBySlug, getVenues } from "@/lib/data";

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ venue?: string; date?: string }>;
}) {
  const { venue: venueSlug, date } = await searchParams;
  const venues = getVenues();
  const selectedVenue = getVenueBySlug(venueSlug ?? "") ?? venues[0];
  const blockedDates = await getBlockedDatesForVenue(selectedVenue.id);

  return (
    <main className="section-shell py-12">
      <BookingForm
        venue={selectedVenue}
        timeSlots={getTimeSlots()}
        blockedDates={blockedDates}
        submitAction={submitBookingRequest}
        initialDate={date}
      />
    </main>
  );
}
