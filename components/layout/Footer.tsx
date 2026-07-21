import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";

const PORTFOLIO_CASE_STUDY = `${
  process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? "http://localhost:3000"
}/projects/novatech-solutions`;

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-display text-xl font-bold">
            <span className="text-teal-300">Nova</span>Tech Solutions
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {SITE.description}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">
            Explore
          </p>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/75 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>
              <a href={`tel:${SITE.phone}`} className="hover:text-white">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li>{SITE.address}</li>
            <li>{SITE.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>{SITE.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>Managed IT · Consulting · Cybersecurity</p>
            <a
              href={PORTFOLIO_CASE_STUDY}
              className="text-white/75 transition hover:text-white"
            >
              View portfolio case study →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
