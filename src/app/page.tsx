import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { FeaturesGrid } from "@/components/landing/FeaturesGrid";
import { Footer } from "@/components/landing/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { StatsBar } from "@/components/landing/StatsBar";
import { VenueCard } from "@/components/landing/VenueCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { amenityHighlights, bookingSteps, landingStats, testimonials } from "@/lib/constants/venue";
import { getVenues } from "@/lib/data";

export default function HomePage() {
  const venues = getVenues();

  return (
    <main>
      <HeroSection />
      <StatsBar stats={landingStats} />

      <section id="venues" className="section-shell py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">
              Signature portfolio
            </p>
            <h2 className="display-title mt-3 text-5xl text-[var(--color-text)]">Our Signature Spaces</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-[var(--color-text-muted)]">
            From cinematic ballroom celebrations to private executive briefings, each venue is designed
            for premium hosting, flexible layouts, and elevated service.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {venues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      </section>

      <section className="section-shell py-24">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Why teams choose us</p>
          <h2 className="display-title mt-3 text-5xl text-[var(--color-text)]">Luxury service, modern booking flow</h2>
        </div>
        <FeaturesGrid items={amenityHighlights} />
      </section>

      <section className="section-shell py-24">
        <Card className="rounded-[36px] p-8 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">How it works</p>
              <h2 className="display-title mt-3 text-5xl text-[var(--color-text)]">Browse, book, celebrate</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[var(--color-text-muted)]">
              The entire guest flow is designed to feel polished on first contact and practical for teams
              handling approvals behind the scenes.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {bookingSteps.map((step, index) => (
              <div key={step.title} className="relative rounded-[28px] border border-white/8 bg-black/10 p-6">
                <div className="flex size-12 items-center justify-center rounded-full border border-[rgba(201,168,76,0.45)] bg-[rgba(201,168,76,0.08)] text-lg text-[var(--color-gold-light)]">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-[var(--color-text)]">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)]">{step.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="section-shell py-24">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Guest voices</p>
          <h2 className="display-title mt-3 text-5xl text-[var(--color-text)]">Experiences worth returning to</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="rounded-[32px] p-6">
              <div className="flex items-center gap-4">
                <div className="relative size-14 overflow-hidden rounded-full border border-white/10">
                  <Image src={testimonial.avatar} alt={testimonial.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-text)]">{testimonial.name}</p>
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-gold-light)]">
                    {testimonial.eventType}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex gap-1 text-[var(--color-gold-light)]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-[var(--color-text-muted)]">“{testimonial.quote}”</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-shell py-24">
        <Card className="relative overflow-hidden rounded-[40px] border-[rgba(201,168,76,0.18)] p-10 sm:p-14">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_right,_rgba(201,168,76,0.18),_transparent_58%)] lg:block" />
          <div className="relative z-10 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Final call to action</p>
            <h2 className="display-title mt-4 text-6xl leading-none text-[var(--color-text)]">
              <span className="gold-gradient-text">Book your event</span> with confidence
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-text-muted)]">
              Start your request today, receive tailored review notes from the venue team, and manage every
              follow-up through a polished guest and admin experience.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/booking" className="inline-flex items-center gap-2">
                Book Your Event
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Card>
      </section>

      <Footer />
    </main>
  );
}
