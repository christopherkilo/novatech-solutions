import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaBand } from "@/components/home/CtaBand";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Illustrative answers about the fictional ${SITE.name} managed IT and consulting service model.`,
};

export default function FaqPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Answers before the kickoff call"
          description="Explore practical answers about support, security, remote work, and onboarding."
          align="center"
          headingLevel="h1"
        />
        <Accordion />
      </section>
      <CtaBand />
    </>
  );
}
