import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { currency } from "@/lib/utils/date.utils";
import type { DashboardStats } from "@/types";

export function StatsCards({ stats }: { stats: DashboardStats }) {
  const cards = [
    { label: "Total Bookings", value: stats.totalBookings.toString(), hint: "All requests received" },
    { label: "Pending Review", value: stats.pendingCount.toString(), hint: "Awaiting action" },
    { label: "Approved This Month", value: stats.approvedThisMonth.toString(), hint: "Current monthly approvals" },
    { label: "Revenue Estimate", value: currency(stats.revenueEstimate), hint: "Approved bookings only" },
  ];

  return (
    <div className="grid gap-4 xl:grid-cols-4">
      {cards.map((card, index) => (
        <Card key={card.label} className="rounded-[28px] p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-text-muted)]">{card.label}</p>
            {index === 1 ? <Badge status="pending">Live queue</Badge> : null}
          </div>
          <p className="mt-5 text-3xl font-semibold text-[var(--color-text)]">{card.value}</p>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">{card.hint}</p>
        </Card>
      ))}
    </div>
  );
}
