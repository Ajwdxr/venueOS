import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/booking", label: "Book Now" },
  { href: "/track", label: "Track Booking" },
  { href: "/admin/login", label: "Admin Portal" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/6 py-12">
      <div className="section-shell grid gap-10 md:grid-cols-4">
        <div>
          <h3 className="display-title text-3xl text-[var(--color-text)]">VenueOS</h3>
          <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)]">
            Refined venue discovery, premium booking flows, and live operational clarity.
          </p>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-[var(--color-gold-light)]">Quick Links</p>
          <div className="mt-4 flex flex-col gap-3">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-[var(--color-gold-light)]">Contact</p>
          <div className="mt-4 space-y-3 text-sm text-[var(--color-text-muted)]">
            <p>hello@venueos.co</p>
            <p>+65 8000 3300</p>
            <p>18 Marina Promenade, Singapore</p>
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-[var(--color-gold-light)]">Social</p>
          <div className="mt-4 space-y-3 text-sm text-[var(--color-text-muted)]">
            <p>Instagram</p>
            <p>LinkedIn</p>
            <p>Pinterest</p>
          </div>
        </div>
      </div>
      <div className="section-shell mt-10 flex flex-col gap-3 border-t border-white/6 pt-6 text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)] md:flex-row md:items-center md:justify-between">
        <p>© 2026 VenueOS. Crafted for premium event teams.</p>
        <div className="flex gap-4">
          <span>Privacy</span>
          <span>Terms</span>
          <span>PWA Ready</span>
        </div>
      </div>
    </footer>
  );
}
