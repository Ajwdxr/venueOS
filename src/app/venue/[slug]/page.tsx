import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { notFound } from "next/navigation";
import { AmenitiesList } from "@/components/venue/AmenitiesList";
import { BookingCTA } from "@/components/venue/BookingCTA";
import { VenueGallery } from "@/components/venue/VenueGallery";
import { VenueSpecs } from "@/components/venue/VenueSpecs";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { getBlockedDatesForVenue, getVenueBySlug, getVenues } from "@/lib/data";
import { formatDateLabel } from "@/lib/utils/date.utils";

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const venue = getVenueBySlug(slug);

  if (!venue) {
    notFound();
  }

  const blockedDates = await getBlockedDatesForVenue(venue.id);
  const similarVenues = getVenues().filter((item) => item.id !== venue.id).slice(0, 2);

  return (
    <main className="section-shell py-12">
      <VenueGallery images={venue.images} name={venue.name} />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <div>
            <Badge status="live">Featured venue</Badge>
            <h1 className="display-title mt-5 text-6xl text-[var(--color-text)]">{venue.name}</h1>
            <p className="mt-3 text-lg text-[var(--color-text-muted)]">{venue.tagline}</p>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-[var(--color-text-muted)]">
              <span className="inline-flex items-center gap-2">
                <Star className="size-4 text-[var(--color-gold-light)]" />
                {venue.rating.toFixed(1)} rating
              </span>
              <Link
                href={`https://maps.google.com/?q=${encodeURIComponent(venue.address)}`}
                className="inline-flex items-center gap-2 hover:text-[var(--color-text)]"
              >
                <MapPin className="size-4 text-[var(--color-gold-light)]" />
                {venue.location}
              </Link>
            </div>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--color-text-muted)]">{venue.description}</p>
          </div>

          <VenueSpecs venue={venue} />

          <Card className="rounded-[32px] p-6">
            <h2 className="display-title text-4xl text-[var(--color-text)]">Amenities</h2>
            <div className="mt-6">
              <AmenitiesList amenities={venue.amenities} />
            </div>
          </Card>

          <Card className="rounded-[32px] p-6">
            <h2 className="display-title text-4xl text-[var(--color-text)]">Availability Preview</h2>
            <p className="mt-3 text-sm text-[var(--color-text-muted)]">
              Dates already holding active requests or approvals are shown below.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {blockedDates.length ? (
                blockedDates.map((date) => (
                  <div
                    key={date}
                    className="rounded-full border border-white/10 bg-black/10 px-4 py-2 text-sm text-[var(--color-text)]"
                  >
                    {formatDateLabel(date)}
                  </div>
                ))
              ) : (
                <div className="rounded-full border border-[rgba(201,168,76,0.35)] bg-[rgba(201,168,76,0.08)] px-4 py-2 text-sm text-[var(--color-gold-light)]">
                  Open availability this month
                </div>
              )}
            </div>
          </Card>

          <div>
            <h2 className="display-title text-4xl text-[var(--color-text)]">Similar Venues</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {similarVenues.map((item) => (
                <Card key={item.id} className="rounded-[30px] p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-gold-light)]">{item.location}</p>
                  <h3 className="display-title mt-3 text-3xl text-[var(--color-text)]">{item.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)]">{item.tagline}</p>
                  <Link
                    href={`/venue/${item.slug}`}
                    className="mt-5 inline-flex text-sm text-[var(--color-gold-light)] hover:text-[var(--color-gold)]"
                  >
                    View venue
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div>
          <BookingCTA venue={venue} />
        </div>
      </div>
    </main>
  );
}
