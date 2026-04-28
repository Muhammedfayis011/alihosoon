import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, PageHeader } from "@/components/page-shell";
import projectCeiling from "@/assets/project-ceiling.jpg";
import projectGypsum from "@/assets/project-gypsum.jpg";
import projectPainting from "@/assets/project-painting.jpg";
import projectPartition from "@/assets/project-partition.jpg";
import projectVilla from "@/assets/project-villa.jpg";
import projectShop from "@/assets/project-shop.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Recent Interior & Gypsum Work | Alihoson Decor" },
      {
        name: "description",
        content:
          "Browse Alihoson Decor's portfolio of villa interiors, office partitions, ceilings and painting projects across Abu Dhabi.",
      },
      { property: "og:title", content: "Projects — Alihoson Decor Portfolio" },
      { property: "og:description", content: "Quality work that speaks for itself." },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  { img: projectVilla, title: "Grand Villa Entrance", tag: "Villa Interior", desc: "Classical gypsum dome with crystal chandeliers and marble flooring." },
  { img: projectCeiling, title: "Geometric LED Ceiling", tag: "False Ceiling", desc: "Layered hexagonal ceiling with integrated cove LED lighting." },
  { img: projectGypsum, title: "Classical Gypsum Walls", tag: "Wall Decoration", desc: "Custom moldings and panel work for a luxury living room." },
  { img: projectPainting, title: "Bedroom Texture Finish", tag: "Painting Works", desc: "Soft texture wall paint with refined cream tonal palette." },
  { img: projectPartition, title: "Modern Office Partition", tag: "Drywall Partition", desc: "Glass-and-drywall office partitioning with clean lines." },
  { img: projectShop, title: "Retail Shop Fit-out", tag: "Commercial", desc: "Custom curved gypsum ceiling for a premium retail space." },
];

function ProjectsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Portfolio"
        title="Quality work that speaks for itself."
        description="A selection of recent residential, commercial and office projects we've completed across Abu Dhabi."
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <figure
              key={p.title}
              className="group overflow-hidden rounded-2xl bg-card shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-smooth group-hover:opacity-100" />
              </div>
              <figcaption className="p-6">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">{p.tag}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center justify-center gap-4 rounded-3xl border border-gold/30 bg-cream p-12 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Have a project in mind?</p>
          <h3 className="font-display text-3xl font-semibold md:text-4xl">
            Let’s create something beautiful together.
          </h3>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-charcoal shadow-gold"
          >
            Get a free quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}