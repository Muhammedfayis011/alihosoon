import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Lightbulb, Paintbrush, Layers, ArrowRight } from "lucide-react";
import { PageShell, PageHeader } from "@/components/page-shell";
import projectCeiling from "@/assets/project-ceiling.jpg";
import projectGypsum from "@/assets/project-gypsum.jpg";
import projectPainting from "@/assets/project-painting.jpg";
import projectPartition from "@/assets/project-partition.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Gypsum, Ceiling, Painting & Partition | Alihoson Decor" },
      {
        name: "description",
        content:
          "Gypsum decoration, false ceilings, interior & exterior painting and drywall partitioning by Alihoson Decor in Abu Dhabi.",
      },
      { property: "og:title", content: "Services — Alihoson Decor Abu Dhabi" },
      { property: "og:description", content: "Complete interior solutions for villas, offices and commercial spaces." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: Sparkles,
    title: "Gypsum Decoration",
    img: projectGypsum,
    items: ["Ceiling designs", "Wall designs", "Custom gypsum work"],
    desc: "Sculpted ceiling and wall pieces that bring character and elegance to any room.",
  },
  {
    icon: Lightbulb,
    title: "False Ceiling & Tiles",
    img: projectCeiling,
    items: ["Modern ceiling styles", "LED ceiling designs", "Grid ceiling installation"],
    desc: "Contemporary false ceilings with integrated lighting for a polished, modern look.",
  },
  {
    icon: Paintbrush,
    title: "Painting Works",
    img: projectPainting,
    items: ["Interior & exterior painting", "Texture painting", "Color consultation"],
    desc: "Flawless finishes inside and out — including textures and expert color guidance.",
  },
  {
    icon: Layers,
    title: "Drywall Partition",
    img: projectPartition,
    items: ["Office partitions", "Room division", "Lightweight wall systems"],
    desc: "Functional, lightweight partitions tailored to your office or residential layout.",
  },
];

function ServicesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="What we offer"
        title="Complete interior solutions, beautifully finished."
        description="From elegant gypsum work to seamless paint and partitions — every detail handled by Alihoson Decor's skilled team."
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="space-y-24">
          {services.map((s, i) => (
            <article
              key={s.title}
              className={`grid items-center gap-12 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative">
                <div className="absolute -inset-4 -z-10 rounded-2xl bg-gradient-gold opacity-20 blur-2xl" />
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-elegant"
                />
              </div>
              <div>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-gold shadow-gold">
                  <s.icon className="h-7 w-7 text-charcoal" />
                </div>
                <p className="mt-6 text-xs font-medium uppercase tracking-[0.3em] text-gold">
                  Service {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">{s.title}</h2>
                <span className="mt-5 inline-block gold-divider" />
                <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{s.desc}</p>
                <ul className="mt-6 space-y-3">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-sm text-foreground/85">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-24 rounded-3xl bg-charcoal p-12 text-center text-white">
          <h3 className="font-display text-3xl font-semibold md:text-4xl">
            Ready to transform your space?
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-white/75">
            Get a free site visit and quotation from our team.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-charcoal shadow-gold"
          >
            Request a free quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}