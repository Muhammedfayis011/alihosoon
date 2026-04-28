import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { WhatsappButton } from "./whatsapp-button";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsappButton />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-cream">
      <div className="absolute inset-0 opacity-[0.04]" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, var(--gold) 0, transparent 40%), radial-gradient(circle at 80% 80%, var(--gold) 0, transparent 40%)",
          }}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-foreground md:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        <div className="mt-8"><span className="gold-divider" /></div>
      </div>
    </section>
  );
}