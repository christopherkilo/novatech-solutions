import { Hero } from "@/components/home/Hero";
import { ServiceCards } from "@/components/home/ServiceCards";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { FAQ_ITEMS } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceCards limit={6} />
      <Testimonials />
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Common questions"
          description="Quick answers about managed IT, security, and how engagement typically works."
        />
        <Accordion items={FAQ_ITEMS.slice(0, 4)} />
        <div className="mt-8">
          <Button href="/faq" variant="outline">
            View all FAQs
          </Button>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
