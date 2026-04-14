import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 hero-grid opacity-20" />
      <div className="section-shell grid min-h-[calc(100vh-5rem)] items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(201,168,76,0.35)] bg-[rgba(201,168,76,0.08)] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">
            <Sparkles className="size-4" />
            Bookings open for December 2025
          </div>
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.34em] text-[var(--color-text-muted)]">
              Luxury venue booking
            </p>
            <h1 className="display-title max-w-3xl text-6xl leading-none text-[var(--color-text)] sm:text-7xl lg:text-8xl">
              Where Moments Become Memories
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[var(--color-text-muted)]">
              Discover editorial event spaces, request premium bookings in minutes, and manage every
              decision through a live operations dashboard.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="#venues" className="inline-flex items-center gap-2">
                Explore Venue
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/booking" className="inline-flex items-center gap-2">
                Check Availability
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-[38px] bg-[radial-gradient(circle_at_top,_rgba(201,168,76,0.22),_transparent_58%)] blur-3xl" />
          <div className="glass-panel gold-ring relative overflow-hidden rounded-[38px] border border-white/10 p-3">
            <div className="relative h-[560px] overflow-hidden rounded-[28px]">
              <Image
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80"
                alt="Luxury venue ballroom"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,26,0)_0%,rgba(10,14,26,0.24)_42%,rgba(10,14,26,0.92)_100%)]" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="glass-panel rounded-[28px] border border-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">
                    Signature collection
                  </p>
                  <div className="mt-3 flex items-end justify-between gap-6">
                    <div>
                      <h2 className="display-title text-3xl text-[var(--color-text)]">The Grand Ballroom</h2>
                      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                        Chandeliers, grand processionals, and event-ready production.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-right">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
                        Starting from
                      </p>
                      <p className="mt-1 text-lg font-semibold text-[var(--color-text)]">SGD 800/hr</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
