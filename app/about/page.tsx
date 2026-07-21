import type { Metadata } from "next";
import { ABOUT_STATS, SITE } from "@/lib/constants";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description: `Explore the fictional ${SITE.name} mission, approach, and operating principles in this frontend portfolio demo.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="gradient-hero border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="About"
            title="A technology partner built on trust"
            description="This fictional company profile shows how NovaTech would help organizations run secure, dependable technology—so teams can focus on customers, not outages."
            headingLevel="h1"
          />
          <div className="grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="space-y-4 text-base leading-relaxed text-muted">
                <p>
                  We operate like an extension of your team: clear priorities,
                  documented systems, and support that feels human. Whether you
                  need fully managed IT or project-based consulting, we tailor
                  engagements to business outcomes—not buzzwords.
                </p>
                <p>
                  Our specialists cover infrastructure, cybersecurity, cloud,
                  and modern web presence with the same standard: practical
                  recommendations, careful execution, and transparent reporting.
                </p>
                <Button href="/contact">Talk with our team</Button>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="grid grid-cols-2 gap-4">
                {ABOUT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border bg-surface p-5 shadow-sm"
                  >
                    <p className="font-display text-3xl font-bold text-primary">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
