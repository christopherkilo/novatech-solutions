import type { Metadata } from "next";
import { PORTFOLIO_ITEMS, SITE } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/shared/Reveal";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Selected ${SITE.name} engagements across managed IT, security, cloud, and web projects.`,
};

export default function PortfolioPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfolio"
          title="Selected client engagements"
          description="Placeholder case summaries you can replace with real project outcomes and metrics."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.04}>
              <article className="h-full rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:border-accent/35 hover:shadow-md">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {item.category}
                </p>
                <h2 className="mt-3 font-display text-xl font-semibold text-ink">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
