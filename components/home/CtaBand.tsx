"use client";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/Reveal";

export function CtaBand() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl gradient-band px-8 py-10 text-white md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              Ready for technology that supports the business—not the other way around?
            </h2>
            <p className="mt-3 text-sm text-white/80 md:text-base">
              Schedule a discovery call and see how NovaTech can stabilize, secure, and modernize your stack.
            </p>
          </div>
          <Button href="/contact" variant="outline" className="border-white/30 bg-white text-primary hover:bg-white/90">
            Get Started
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
