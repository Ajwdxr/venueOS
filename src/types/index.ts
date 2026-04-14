export type BookingStatus = "pending" | "approved" | "rejected";
export type DurationType = "half_day" | "full_day";
export type EventType =
  | "wedding"
  | "corporate"
  | "birthday"
  | "conference"
  | "other";

export interface Venue {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  capacity: number;
  pricePerHour: number;
  priceFullDay: number;
  location: string;
  address: string;
  amenities: string[];
  images: string[];
  thumbnail: string;
  isActive: boolean;
  createdAt: string;
  areaSqft: number;
  ceilingHeightM: number;
  seatedCapacity: number;
  standingCapacity: number;
  theatreCapacity: number;
  parkingSpots: number;
  rating: number;
}

export interface TimeSlot {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
  slotType: "morning" | "afternoon" | "evening" | "full_day";
  durationHours: number;
  durationType: DurationType;
}

export interface Booking {
  id: string;
  bookingRef: string;
  venueId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  organization?: string;
  eventName: string;
  eventType: EventType;
  expectedGuests: number;
  specialRequests?: string;
  bookingDate: string;
  timeSlotId: string;
  durationType: DurationType;
  status: BookingStatus;
  adminNotes?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  createdAt: string;
  updatedAt: string;
  estimatedPrice: number;
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  bookingRef: string;
  timestamp: string;
}

export interface DashboardStats {
  totalBookings: number;
  pendingCount: number;
  approvedThisMonth: number;
  revenueEstimate: number;
}

export interface BookingFormValues {
  venueSlug: string;
  bookingDate: string;
  timeSlotId: string;
  durationType: DurationType;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  organization?: string;
  eventName: string;
  eventType: EventType;
  expectedGuests: number;
  specialRequests?: string;
  termsAccepted: boolean;
}

export interface AdminLoginValues {
  email: string;
  password: string;
}
