import { Headphones, Martini, MonitorPlay, Sparkles, TentTree, UsersRound } from "lucide-react";
import { Card } from "@/components/ui/Card";

const icons = [Sparkles, Martini, MonitorPlay, UsersRound, TentTree, Headphones];

export function FeaturesGrid({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => {
        const Icon = icons[index % icons.length];
        return (
          <Card key={item.title} className="rounded-[30px] p-6">
            <div className="flex size-12 items-center justify-center rounded-2xl border border-[rgba(201,168,76,0.35)] bg-[rgba(201,168,76,0.08)] text-[var(--color-gold-light)]">
              <Icon className="size-5" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-[var(--color-text)]">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)]">{item.description}</p>
          </Card>
        );
      })}
    </div>
  );
}
