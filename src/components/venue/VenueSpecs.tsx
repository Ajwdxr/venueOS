import { Card } from "@/components/ui/Card";
import type { Venue } from "@/types";

export function VenueSpecs({ venue }: { venue: Venue }) {
  const specs = [
    ["Area", `${venue.areaSqft.toLocaleString()} sqft`],
    ["Height", `${venue.ceilingHeightM} m`],
    ["Seated", `${venue.seatedCapacity}`],
    ["Standing", `${venue.standingCapacity}`],
    ["Theatre", `${venue.theatreCapacity}`],
    ["Parking", `${venue.parkingSpots} spots`],
  ];

  return (
    <Card className="rounded-[32px] p-6">
      <h3 className="display-title text-3xl text-[var(--color-text)]">Venue Specs</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {specs.map(([label, value]) => (
          <div key={label} className="rounded-[24px] border border-white/8 bg-black/10 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]">{label}</p>
            <p className="mt-2 text-lg text-[var(--color-text)]">{value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
