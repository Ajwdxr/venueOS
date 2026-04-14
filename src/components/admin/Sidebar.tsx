import Link from "next/link";
import { LayoutDashboard, LogOut, Settings, SquareKanban, Tent } from "lucide-react";
import { logoutAdmin } from "@/lib/actions/admin.actions";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "Bookings", icon: SquareKanban },
  { href: "/admin/dashboard#venues", label: "Venues", icon: Tent },
  { href: "/admin/dashboard#settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="glass-panel flex h-full flex-col rounded-[32px] border border-white/10 p-6">
      <div>
        <p className="display-title text-3xl text-[var(--color-text)]">VenueOS</p>
        <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Admin portal</p>
      </div>
      <nav className="mt-8 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-[var(--color-text-muted)] hover:bg-white/6 hover:text-[var(--color-text)]"
            >
              <Icon className="size-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <form action={logoutAdmin} className="mt-auto">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm text-[var(--color-text-muted)] hover:bg-white/6 hover:text-[var(--color-text)]"
        >
          <LogOut className="size-4" />
          Logout
        </button>
      </form>
    </aside>
  );
}
