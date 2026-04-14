import type { TimeSlot, Venue } from "@/types";

export function estimateSlotPrice(venue: Venue, slot: TimeSlot) {
  if (slot.durationType === "full_day") {
    return venue.priceFullDay;
  }

  return venue.pricePerHour * slot.durationHours;
}
