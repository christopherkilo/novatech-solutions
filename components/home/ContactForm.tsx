"use client";

import { useState } from "react";
import { MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/shared/Reveal";
import { SITE } from "@/lib/constants";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sent");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Contact"
        title="Let's discuss your technology goals"
        description="Tell us about your environment, timeline, and priorities. We'll follow up with next steps."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-ink">Name</span>
                <input
                  name="name"
                  required
                  autoComplete="name"
                  className="w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-ink outline-none transition focus:border-accent"
                  placeholder="Full name"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-ink">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-ink outline-none transition focus:border-accent"
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label className="mt-4 block text-sm">
              <span className="mb-1.5 block font-medium text-ink">Company</span>
              <input
                name="company"
                autoComplete="organization"
                className="w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-ink outline-none transition focus:border-accent"
                placeholder="Company name"
              />
            </label>
            <label className="mt-4 block text-sm">
              <span className="mb-1.5 block font-medium text-ink">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                className="w-full resize-y rounded-lg border border-border bg-bg px-3 py-2.5 text-ink outline-none transition focus:border-accent"
                placeholder="How can we help?"
              />
            </label>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button type="submit">
                <Send className="size-4" aria-hidden />
                Send message
              </Button>
              {status === "sent" ? (
                <p className="text-sm text-accent" role="status">
                  Message captured as a placeholder — connect your backend later.
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex h-full flex-col gap-5">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <h3 className="font-display text-lg font-semibold text-ink">
                Office
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                <li>{SITE.address}</li>
                <li>
                  <a className="hover:text-primary" href={`tel:${SITE.phone}`}>
                    {SITE.phone}
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-primary"
                    href={`mailto:${SITE.email}`}
                  >
                    {SITE.email}
                  </a>
                </li>
                <li>{SITE.hours}</li>
              </ul>
            </div>

            <div
              className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden rounded-2xl border border-border bg-[#dbe7f3]"
              role="img"
              aria-label="Google Maps placeholder for NovaTech Solutions office location"
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              <div className="relative z-10 mx-4 max-w-xs rounded-xl border border-border bg-surface px-4 py-3 text-center shadow-md">
                <MapPin className="mx-auto size-5 text-accent" aria-hidden />
                <p className="mt-2 text-sm font-semibold text-ink">
                  Google Maps placeholder
                </p>
                <p className="mt-1 text-xs text-muted">{SITE.address}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
