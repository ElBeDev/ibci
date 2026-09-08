"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { BUSINESS, NAV_LINKS } from "@/lib/site-data";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-cream-100/85 backdrop-blur-md">
      <Container className="relative flex h-19 items-center justify-between">
        <Logo />

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 xl:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                  active ? "text-heading" : "text-ink-500 hover:text-heading"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            aria-label={`Call ${BUSINESS.phoneDisplay}`}
            title={BUSINESS.phoneDisplay}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 text-heading transition-colors hover:border-ink-900/30 active:scale-[0.98]"
          >
            <Phone size={15} strokeWidth={2.25} />
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-cta px-5 py-2.5 text-[13px] font-semibold whitespace-nowrap text-cta-text transition-colors hover:bg-cta-hover active:scale-[0.98]"
          >
            Schedule a Consultation
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 text-heading xl:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-cream-300 bg-cream-100 xl:hidden">
          <Container className="flex flex-col gap-1 py-5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-semibold text-heading hover:bg-cream-200"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full border border-ink-900/15 px-5 py-3.5 text-sm font-semibold text-heading"
              >
                <Phone size={16} />
                Call {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-full bg-cta px-5 py-3.5 text-sm font-semibold text-cta-text"
              >
                Schedule a Consultation
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
