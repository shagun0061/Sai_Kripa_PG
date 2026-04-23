import { Home } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary py-12 text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <Home className="h-6 w-6" />
            <span className="text-lg font-bold tracking-tight">Sai Kripa PG</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-4 text-center text-xs text-primary-foreground/50">
          Your home away from home in Sector 71, Mohali (SAS Nagar) — safe, comfortable &amp; affordable
        </p>
        <div className="mt-6 border-t border-primary-foreground/10 pt-6 text-center text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} Sai Kripa PG. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
