"use client";

import { useMemo, useState } from "react";
import { BookingFilters } from "@/components/admin/BookingFilters";
import { BookingsTable } from "@/components/admin/BookingsTable";
import type { Booking, TimeSlot, Venue } from "@/types";

interface BookingsManagerProps {
  bookings: Booking[];
  venues: Venue[];
  timeSlots: TimeSlot[];
}

export function BookingsManager({ bookings, venues, timeSlots }: BookingsManagerProps) {
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesStatus = status === "all" ? true : booking.status === status;
      const query = search.trim().toLowerCase();
      const matchesSearch = query
        ? [booking.bookingRef, booking.guestName, booking.guestEmail].some((value) =>
            value.toLowerCase().includes(query),
          )
        : true;

      return matchesStatus && matchesSearch;
    });
  }, [bookings, search, status]);

  return (
    <div className="space-y-6">
      <BookingFilters
        status={status}
        search={search}
        onStatusChange={setStatus}
        onSearchChange={setSearch}
      />
      <BookingsTable bookings={filteredBookings} venues={venues} timeSlots={timeSlots} />
    </div>
  );
}
