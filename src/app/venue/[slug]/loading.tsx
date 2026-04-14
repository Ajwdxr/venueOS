import { Skeleton } from "@/components/ui/Skeleton";

export default function VenueLoading() {
  return (
    <main className="section-shell py-16">
      <Skeleton className="h-[60vh] rounded-[36px]" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <Skeleton className="h-96 rounded-[32px]" />
        <Skeleton className="h-72 rounded-[32px]" />
      </div>
    </main>
  );
}
