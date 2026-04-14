import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/track", label: "Track Booking" },
  { href: "/admin/login", label: "Admin" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-[rgba(10,14,26,0.72)] backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl border border-[rgba(201,168,76,0.45)] bg-[rgba(201,168,76,0.08)] text-[var(--color-gold-light)]">
            <CalendarDays className="size-5" />
          </div>
          <div>
            <p className="display-title text-2xl leading-none text-[var(--color-text)]">VenueOS</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.28em] text-[var(--color-text-muted)]">
              Smart booking suite
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button asChild className="hidden md:inline-flex" size="sm">
          <Link href="/booking">Book Your Event</Link>
        </Button>
      </div>
    </header>
  );
}
