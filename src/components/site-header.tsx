import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-gold shadow-gold">
            <span className="font-display text-xl font-bold text-charcoal">A</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold tracking-wide text-foreground">
              Alihoson <span className="text-gold">Decor</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Interior · Gypsum · Abu Dhabi
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "text-gold" }}
              className={cn(
                "relative px-4 py-2 text-sm font-medium text-foreground/80 transition-smooth hover:text-gold",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+971551543909"
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-soft/30 px-5 py-2.5 text-sm font-medium text-charcoal transition-smooth hover:bg-gold-soft/60"
          >
            <Phone className="h-4 w-4 text-gold" />
            +971 55 154 3909
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "text-gold" }}
                onClick={() => setOpen(false)}
                className="border-b border-border/40 py-3 text-base font-medium text-foreground/90"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="tel:+971551543909"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-5 py-3 text-sm font-semibold text-charcoal shadow-gold"
            >
              <Phone className="h-4 w-4" />
              Call +971 55 154 3909
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}