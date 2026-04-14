import { Card } from "@/components/ui/Card";

export function EventDetailsStep() {
  return (
    <Card className="rounded-[28px] border border-[rgba(201,168,76,0.16)] p-5">
      <p className="text-sm leading-7 text-[var(--color-text-muted)]">
        Share guest counts, event type, and planning notes so the operations team can assess fit,
        layout options, and support requirements before approval.
      </p>
    </Card>
  );
}
