import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { currency } from "@/lib/utils/date.utils";
import type { Venue } from "@/types";

export function VenueCard({ venue }: { venue: Venue }) {
  return (
    <Link href={`/venue/${venue.slug}`} className="group block h-full">
      <Card className="h-full overflow-hidden rounded-[32px] border-white/10 transition group-hover:-translate-y-1 group-hover:border-[rgba(201,168,76,0.4)] group-hover:shadow-[0_26px_70px_rgba(201,168,76,0.12)]">
        <div className="relative h-72">
          <Image src={venue.thumbnail} alt={venue.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,26,0.06),rgba(10,14,26,0.82))]" />
          <div className="absolute left-5 top-5 rounded-full border border-[rgba(201,168,76,0.4)] bg-[rgba(10,14,26,0.7)] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">
            Signature space
          </div>
        </div>
        <div className="space-y-5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="display-title text-4xl text-[var(--color-text)]">{venue.name}</h3>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">{venue.tagline}</p>
            </div>
            <ArrowUpRight className="size-5 text-[var(--color-gold-light)]" />
          </div>
          <div className="flex items-center justify-between rounded-[24px] border border-white/8 bg-black/10 px-4 py-3">
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <Users className="size-4" />
              Capacity {venue.capacity}
            </div>
            <p className="text-sm font-semibold text-[var(--color-text)]">{currency(venue.pricePerHour)}/hr</p>
          </div>
        </div>
      </Card>
    </Link>
  );
}
