import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Hammer,
  Lightbulb,
  Layers,
  Paintbrush,
  Sparkles,
  Star,
} from "lucide-react";
import { ContactWhatsappForm } from "@/components/contact-whatsapp-form";
import { PageShell } from "@/components/page-shell";
import heroImg from "@/assets/hero-interior.jpg";
import projectCeiling from "@/assets/project-ceiling.jpg";
import projectGypsum from "@/assets/project-gypsum.jpg";
import projectVilla from "@/assets/project-villa.jpg";
import reviewerAhmed from "@/assets/reviewer-ahmed.jpg";
import reviewerFatima from "@/assets/reviewer-fatima.jpg";
import reviewerKhalid from "@/assets/reviewer-khalid.jpg";
import reviewerNoura from "@/assets/reviewer-noura.jpg";
import reviewerOmar from "@/assets/reviewer-omar.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alihoson Decor — Interior & Gypsum Decoration in Abu Dhabi" },
      {
        name: "description",
        content:
          "Alihoson Decor — premium gypsum decoration, false ceilings, painting & drywall partition services across Abu Dhabi. Quality finishing at affordable rates.",
      },
      {
        property: "og:title",
        content: "Alihoson Decor — Interior & Gypsum Decoration in Abu Dhabi",
      },
      {
        property: "og:description",
        content:
          "Transforming spaces with style & perfection. Free quotes — call +971 55 154 3909.",
      },
    ],
  }),
  component: HomePage,
});

const services = [
  {
    icon: Sparkles,
    title: "Gypsum Decoration",
    desc: "Custom ceiling & wall designs that elevate every room.",
  },
  {
    icon: Lightbulb,
    title: "False Ceiling & LED",
    desc: "Modern, grid and LED ceilings with crisp finish.",
  },
  {
    icon: Paintbrush,
    title: "Painting Works",
    desc: "Interior, exterior & texture painting with color advice.",
  },
  {
    icon: Layers,
    title: "Drywall Partition",
    desc: "Lightweight, durable office and room partitions.",
  },
];

const features = [
  "Experienced & skilled team",
  "Affordable, transparent pricing",
  "On-time project delivery",
  "Premium quality materials",
  "Free site visit & quotation",
  "100% customer satisfaction",
];

const reviews = [
  {
    name: "Ahmed Al Mansoori",
    role: "Villa Owner",
    image: reviewerAhmed,
    review:
      "Alihoson Decor finished our gypsum ceiling beautifully. The team was clean, fast and very professional.",
  },
  {
    name: "Fatima Rahman",
    role: "Apartment Client",
    image: reviewerFatima,
    review:
      "Excellent painting and ceiling work. They understood the design and delivered a premium finish.",
  },
  {
    name: "Khalid Saeed",
    role: "Office Project",
    image: reviewerKhalid,
    review:
      "The drywall partitions were installed on time with neat edges and strong quality materials.",
  },
  {
    name: "Noura Hassan",
    role: "Interior Renovation",
    image: reviewerNoura,
    review: "Very reliable team. Our living room looks modern, bright and perfectly finished now.",
  },
  {
    name: "Omar Farooq",
    role: "Shop Fit-out",
    image: reviewerOmar,
    review:
      "Great value and beautiful work. The false ceiling and lighting changed the whole showroom.",
  },
];

const heroStats = [
  { target: 10, suffix: "+", label: "Years experience" },
  { target: 200, suffix: "+", label: "Projects delivered" },
  { target: 100, suffix: "%", label: "Client satisfaction" },
];

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(target);

  useEffect(() => {
    setCount(0);
    const duration = 1400;
    const startTime = window.performance.now();

    const animate = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextCount = Math.round(target * eased);
      setCount(progress === 1 ? target : nextCount);

      if (progress < 1) {
        window.requestAnimationFrame(animate);
      }
    };

    const frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [target]);

  return <>{`${count}${suffix}`}</>;
}

function HomePage() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroImg}
            alt="Luxury interior with gypsum ceiling"
            width={1920}
            height={1080}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-6 py-24">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
            <span className="gold-divider" /> Abu Dhabi · bahiya
          </p>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] text-white md:text-7xl">
            Transforming Spaces with <span className="italic text-gold">Style & Perfection</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Premium gypsum decoration, false ceilings, painting and drywall partitioning — crafted
            by Alihoson Decor for villas, offices and commercial spaces across Abu Dhabi.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-charcoal shadow-gold transition-smooth hover:scale-[1.02]"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition-smooth hover:bg-white/20"
            >
              View Our Work
            </Link>
          </div>

          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-8 border-t border-white/15 pt-8">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-semibold text-gold">
                  <CountUpNumber target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-white/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Welcome</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Your dream space, our expert touch.
            </h2>
            <span className="mt-6 inline-block gold-divider" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Alihoson Decor is one of the leading interior decoration and gypsum companies based in
              Abu Dhabi. We specialise in delivering high-quality interior solutions including
              gypsum decoration, painting works, false ceilings, and drywall partitioning.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              With years of experience and a skilled team, we transform your ideas into reality with
              precision and creativity.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold"
            >
              About our company <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-2xl bg-gradient-gold opacity-20 blur-2xl" />
            <img
              src={projectGypsum}
              alt="Elegant gypsum wall decoration"
              loading="lazy"
              width={1024}
              height={1024}
              className="aspect-[4/5] w-full rounded-2xl object-cover shadow-elegant"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">What we do</p>
            <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">Our Services</h2>
            <span className="mt-6 inline-block gold-divider" />
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card transition-smooth hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="absolute right-0 top-0 h-24 w-24 -translate-y-12 translate-x-12 rounded-full bg-gold-soft/40 blur-2xl transition-smooth group-hover:scale-150" />
                <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-gold shadow-gold">
                  <s.icon className="h-7 w-7 text-charcoal" />
                </div>
                <h3 className="relative mt-6 font-display text-xl font-semibold">{s.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-6 py-3 text-sm font-medium text-foreground transition-smooth hover:border-gold hover:text-gold"
            >
              All services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <img
              src={projectVilla}
              alt="Luxury villa entrance interior"
              loading="lazy"
              width={1024}
              height={1024}
              className="aspect-square w-full rounded-2xl object-cover shadow-elegant"
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              Why choose us
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">
              Quality work that speaks for itself.
            </h2>
            <span className="mt-6 inline-block gold-divider" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" />
                  <span className="text-sm text-foreground/85">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Project preview */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Featured</p>
              <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
                Recent Projects
              </h2>
              <span className="mt-6 inline-block gold-divider" />
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { img: projectCeiling, title: "LED False Ceiling", tag: "Villa · Abu Dhabi" },
              { img: projectGypsum, title: "Classical Gypsum Walls", tag: "Residence" },
              { img: projectVilla, title: "Grand Villa Entrance", tag: "Luxury Villa" },
            ].map((p) => (
              <figure
                key={p.title}
                className="group overflow-hidden rounded-2xl bg-card shadow-card"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-6">
                  <p className="text-xs uppercase tracking-wider text-gold">{p.tag}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold">{p.title}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="overflow-hidden py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Client reviews</p>
          <h2 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
            What our customers say
          </h2>
          <span className="mt-6 inline-block gold-divider" />
        </div>

        <div className="review-marquee mx-auto mt-14 max-w-7xl px-6">
          <div className="review-marquee-track">
            {[...reviews, ...reviews].map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                className="w-[300px] flex-shrink-0 rounded-2xl border border-border bg-card p-7 text-center shadow-card md:w-[360px]"
              >
                <div className="mx-auto h-24 w-24 overflow-hidden rounded-2xl border-2 border-gold/40 shadow-gold">
                  <img
                    src={review.image}
                    alt={`${review.name} review portrait`}
                    loading="lazy"
                    width={768}
                    height={768}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-5 flex justify-center gap-1 text-gold">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  “{review.review}”
                </p>
                <h3 className="mt-6 font-display text-lg font-semibold">{review.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">{review.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-7xl px-6">
          <ContactWhatsappForm />
        </div>
      </section>

      {/* Testimonial / CTA */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-charcoal" />
        <div className="absolute inset-0 -z-10 opacity-30" aria-hidden>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, var(--gold) 0, transparent 35%), radial-gradient(circle at 90% 50%, var(--gold) 0, transparent 35%)",
            }}
          />
        </div>
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <div className="mx-auto inline-flex items-center gap-1 text-gold">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <blockquote className="mt-6 font-display text-3xl font-medium leading-snug text-white md:text-4xl">
            “Let’s build your dream space today.”
          </blockquote>
          <p className="mt-6 text-base text-white/70">
            From the first sketch to the final coat — Alihoson Decor delivers craftsmanship you can
            feel.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/971551543909"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-charcoal shadow-gold transition-smooth hover:scale-[1.02]"
            >
              <Hammer className="h-4 w-4" /> WhatsApp Free Quote
            </a>
            <a
              href="tel:+971551543909"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-smooth hover:bg-white/10"
            >
              Call +971 55 154 3909
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
