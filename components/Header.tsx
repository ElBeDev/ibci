"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Container } from "./Container";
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
    <header className="sticky top-0 z-50 border-b border-navy-900/10 bg-ivory-50/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold-500/60 font-serif text-sm tracking-wide text-navy-950">
            IBC
          </span>
          <span className="hidden font-serif text-base leading-tight tracking-tight whitespace-nowrap text-navy-950 sm:block">
            International Business
            <br />
            Communications, Inc.
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide whitespace-nowrap transition-colors ${
                  active
                    ? "text-navy-950"
                    : "text-ink-500 hover:text-navy-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            aria-label={`Call ${BUSINESS.phoneDisplay}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 transition-colors hover:border-gold-500 hover:text-gold-600"
          >
            <Phone size={17} />
          </a>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-sm bg-navy-950 px-5 py-3 text-sm font-medium tracking-wide whitespace-nowrap text-ivory-50 uppercase transition-colors hover:bg-navy-800"
          >
            Schedule a Consultation
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 shrink-0 items-center justify-center text-navy-950 xl:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-navy-900/10 bg-ivory-50 xl:hidden">
          <Container className="flex flex-col gap-1 py-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-3 text-base font-medium text-navy-950 hover:bg-navy-900/5"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-sm border border-navy-900/20 px-5 py-3 text-sm font-medium text-navy-950"
              >
                <Phone size={16} />
                Call {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-sm bg-navy-950 px-5 py-3 text-sm font-medium tracking-wide text-ivory-50 uppercase"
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
