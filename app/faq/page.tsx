import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CtaBand } from "@/components/home/CtaBand";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Frequently asked questions about ${SITE.name} managed IT and consulting services.`,
};

export default function FaqPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Answers before the kickoff call"
          description="Animated accordion with keyboard-accessible controls. Expand any question to learn more."
          align="center"
        />
        <Accordion />
      </section>
      <CtaBand />
    </>
  );
}
