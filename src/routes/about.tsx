import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, Home, Briefcase, Store, ShoppingBag, CheckCircle2, ArrowRight } from "lucide-react";
import { PageShell, PageHeader } from "@/components/page-shell";
import projectGypsum from "@/assets/project-gypsum.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Alihoson Decor — Abu Dhabi Interior & Gypsum Specialists" },
      {
        name: "description",
        content:
          "Founded by Haris, Alihoson Decor is a professional interior decoration company in Abu Dhabi delivering villa, office, shop and commercial fit-outs.",
      },
      { property: "og:title", content: "About Alihoson Decor — Abu Dhabi Interior Specialists" },
      { property: "og:description", content: "Style, comfort and functionality — discover our story." },
    ],
  }),
  component: AboutPage,
});

const spaces = [
  { icon: Home, label: "Villas" },
  { icon: Building2, label: "Apartments" },
  { icon: Briefcase, label: "Offices" },
  { icon: Store, label: "Shops" },
  { icon: ShoppingBag, label: "Commercial" },
];

const goals = [
  "High-quality finishing",
  "Affordable pricing",
  "Customer satisfaction",
  "Modern designs",
];

function AboutPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Our Story"
        title="Crafting interiors with precision and pride."
        description="Alihoson Decor is a professional decoration company founded by Haris, offering complete interior and exterior solutions across Abu Dhabi."
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-start gap-16 md:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-2xl bg-gradient-gold opacity-20 blur-2xl" />
            <img
              src={projectGypsum}
              alt="Refined interior decoration"
              loading="lazy"
              width={1024}
              height={1024}
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-elegant"
            />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Who we are</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight">
              Style, comfort and functionality — for every space.
            </h2>
            <span className="mt-6 inline-block gold-divider" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We believe every space should reflect style, comfort, and functionality. From custom
              gypsum work to flawless paint finishes, our team brings craftsmanship to every detail.
            </p>

            <h3 className="mt-10 font-display text-xl font-semibold">We work on</h3>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {spaces.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-card"
                >
                  <s.icon className="h-5 w-5 text-gold" />
                  <span className="text-sm font-medium">{s.label}</span>
                </div>
              ))}
            </div>

            <h3 className="mt-10 font-display text-xl font-semibold">Our goal</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {goals.map((g) => (
                <li key={g} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" />
                  <span className="text-sm">{g}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl border border-gold/30 bg-gold-soft/20 p-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Managing Director</p>
              <p className="mt-2 font-display text-2xl font-semibold">Haris</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Leading every project personally — from quote to handover.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-charcoal shadow-gold"
            >
              Start your project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}