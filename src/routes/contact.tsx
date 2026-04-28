import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, MapPin, User, Clock } from "lucide-react";
import { ContactWhatsappForm } from "@/components/contact-whatsapp-form";
import { PageShell, PageHeader } from "@/components/page-shell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Alihoson Decor — Free Quote in Abu Dhabi" },
      {
        name: "description",
        content:
          "Call or WhatsApp Alihoson Decor at +971 55 154 3909 for gypsum, ceiling, painting and partition work in Abu Dhabi. Free quotes.",
      },
      { property: "og:title", content: "Contact Alihoson Decor — Abu Dhabi" },
      { property: "og:description", content: "Call or WhatsApp us today for a free quote." },
    ],
  }),
  component: ContactPage,
});

const contactCards = [
  {
    icon: Phone,
    title: "Call us",
    value: "+971 55 154 3909",
    href: "tel:+971551543909",
    cta: "Tap to call",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+971 55 154 3909",
    href: "https://wa.me/971551543909?text=Hello%20Alihoson%20Decor",
    cta: "Open WhatsApp",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Abu Dhabi – bahiya, UAE",
    href: "https://www.google.com/maps/search/Abu+Dhabi+bahiya",
    cta: "View on map",
  },
];

function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Get in touch"
        title="Let’s build your dream space today."
        description="Call or WhatsApp us for a free site visit and quote — we usually reply within minutes."
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {contactCards.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card transition-smooth hover:-translate-y-1 hover:border-gold/40 hover:shadow-elegant"
            >
              <div className="absolute right-0 top-0 h-24 w-24 -translate-y-12 translate-x-12 rounded-full bg-gold-soft/40 blur-2xl transition-smooth group-hover:scale-150" />
              <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-gold shadow-gold">
                <c.icon className="h-7 w-7 text-charcoal" />
              </div>
              <h3 className="relative mt-6 font-display text-xl font-semibold">{c.title}</h3>
              <p className="relative mt-2 text-base text-foreground/85">{c.value}</p>
              <p className="relative mt-4 text-xs font-medium uppercase tracking-[0.2em] text-gold">
                {c.cta} →
              </p>
            </a>
          ))}
        </div>

        <ContactWhatsappForm className="mt-16" />

        <div className="mt-16 grid gap-12 rounded-3xl border border-border bg-cream p-10 md:grid-cols-2 md:p-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Company info</p>
            <h2 className="mt-4 font-display text-3xl font-semibold">Alihoson Decor</h2>
            <span className="mt-5 inline-block gold-divider" />
            <ul className="mt-8 space-y-5 text-base">
              <li className="flex items-start gap-4">
                <User className="mt-0.5 h-5 w-5 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Managing Director
                  </p>
                  <p className="font-medium">Haris</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Location</p>
                  <p className="font-medium">Abu Dhabi – bahiya</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock className="mt-0.5 h-5 w-5 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Working hours
                  </p>
                  <p className="font-medium">Sat – Thu · 8:00 AM – 9:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-charcoal p-8 text-white">
            <h3 className="font-display text-2xl font-semibold">Free quote in minutes</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Send us a message on WhatsApp with photos of your space and a brief description. We’ll
              respond with ideas, a clear quote and a recommended timeline.
            </p>
            <a
              href="https://wa.me/971551543909?text=Hello%20Alihoson%20Decor%2C%20I%27d%20like%20a%20free%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-3.5 text-sm font-semibold text-charcoal shadow-gold transition-smooth hover:scale-[1.02]"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
            <a
              href="tel:+971551543909"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-smooth hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> Call now
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
