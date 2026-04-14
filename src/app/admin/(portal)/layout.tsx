import type { ReactNode } from "react";
import { Sidebar } from "@/components/admin/Sidebar";

export default function AdminPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="section-shell py-8">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div>{children}</div>
      </div>
    </main>
  );
}
