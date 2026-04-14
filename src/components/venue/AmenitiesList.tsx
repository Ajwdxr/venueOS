import { Check } from "lucide-react";

export function AmenitiesList({ amenities }: { amenities: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {amenities.map((amenity) => (
        <div
          key={amenity}
          className="flex items-center gap-3 rounded-[22px] border border-white/8 bg-white/4 px-4 py-4"
        >
          <div className="flex size-9 items-center justify-center rounded-full border border-[rgba(201,168,76,0.35)] bg-[rgba(201,168,76,0.08)]">
            <Check className="size-4 text-[var(--color-gold-light)]" />
          </div>
          <span className="text-sm text-[var(--color-text)]">{amenity}</span>
        </div>
      ))}
    </div>
  );
}
