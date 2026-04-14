import type { TimeSlot } from "@/types";

export const timeSlots: TimeSlot[] = [
  {
    id: "slot-morning",
    label: "Morning",
    startTime: "09:00",
    endTime: "13:00",
    slotType: "morning",
    durationHours: 4,
    durationType: "half_day",
  },
  {
    id: "slot-afternoon",
    label: "Afternoon",
    startTime: "13:00",
    endTime: "18:00",
    slotType: "afternoon",
    durationHours: 5,
    durationType: "half_day",
  },
  {
    id: "slot-evening",
    label: "Evening",
    startTime: "18:00",
    endTime: "23:00",
    slotType: "evening",
    durationHours: 5,
    durationType: "half_day",
  },
  {
    id: "slot-full-day",
    label: "Full Day",
    startTime: "09:00",
    endTime: "23:00",
    slotType: "full_day",
    durationHours: 14,
    durationType: "full_day",
  },
];
