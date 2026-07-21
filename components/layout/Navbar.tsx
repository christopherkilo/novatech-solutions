"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Menu } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const PORTFOLIO_CASE_STUDY = `${
  process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? "http://localhost:3000"
}/projects/novatech-solutions`;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 h-[var(--nav-height)] border-b transition-colors duration-300",
          scrolled
            ? "border-border bg-surface/90 backdrop-blur-xl shadow-sm"
            : "border-transparent bg-surface/70 backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink"
          >
            <span
              className="grid size-8 place-items-center rounded-lg gradient-band text-xs font-bold tracking-tight text-band-ink shadow-sm"
              aria-hidden="true"
            >
              NT
            </span>
            <span>
              <span className="text-primary">Nova</span>Tech
              <span className="ml-1 font-medium text-muted">Solutions</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted hover:bg-bg hover:text-ink",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PORTFOLIO_CASE_STUDY}
              className="hidden h-9 items-center gap-2 rounded-lg border border-primary/25 bg-primary/5 px-3 text-sm font-semibold text-primary transition hover:border-primary/40 hover:bg-primary/10 sm:inline-flex"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              Case study
            </a>
            <div className="hidden sm:block">
              <Button href="/contact" size="sm">
                Demo inquiry
              </Button>
            </div>
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-surface lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(true)}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu
        open={open}
        onClose={closeMenu}
        returnFocusRef={menuButtonRef}
      />
      <span className="sr-only">{SITE.name}</span>
    </>
  );
}
