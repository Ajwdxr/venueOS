"use client";

import { Badge } from "@/components/ui/Badge";
import { useRealtimeBookings } from "@/hooks/useRealtimeBookings";

export function RealtimeBadge() {
  const isLive = useRealtimeBookings();
  return <Badge status={isLive ? "live" : "neutral"}>{isLive ? "Realtime Connected" : "Demo Mode"}</Badge>;
}
