import { Link } from "@tanstack/react-router";
import { Phone, MapPin, MessageCircle, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-charcoal text-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-gold">
              <span className="font-display text-xl font-bold text-charcoal">A</span>
            </div>
            <div className="font-display text-xl font-semibold">
              Alihoson <span className="text-gold">Decor</span>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-background/70">
            Transforming spaces with style & perfection. Premium gypsum decoration, painting, false
            ceilings and drywall partitioning across Abu Dhabi.
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold/80">
            <span className="gold-divider" />
            Established in Abu Dhabi
          </div>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-background">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm text-background/70">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/services", label: "Services" },
              { to: "/projects", label: "Projects" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-smooth hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold text-background">Get in touch</h4>
          <ul className="mt-5 space-y-3 text-sm text-background/70">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-gold" />
              <span>Abu Dhabi – bahiya, UAE</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-gold" />
              <a href="tel:+971551543909" className="hover:text-gold">
                +971 55 154 3909
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 text-gold" />
              <a
                href="https://wa.me/971551543909"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                WhatsApp Chat
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-gold" />
              <span>Managing Director: Haris</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-background/50 md:flex-row">
          <p>© 2026 Alihoson Decor. All rights reserved.</p>
          <p>Crafted with care in Abu Dhabi.</p>
        </div>
      </div>
    </footer>
  );
}
