"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { ArrowLink } from "./ArrowLink";
import { Button } from "./Button";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { BUSINESS, NAV_LINKS, SERVICES } from "@/lib/site-data";

/*
  Sits transparently over the dark hero every page opens with, then turns solid
  once the page scrolls. The negative margin pulls the hero up underneath it.
*/
export function Header() {
  const pathname = usePathname();
  const sentinel = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!sentinel.current) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, servicesOpen]);

  const solid = scrolled || menuOpen || servicesOpen;

  return (
    <>
      <div ref={sentinel} aria-hidden className="absolute top-0 h-6 w-px" />
      <header
        className={`sticky top-0 z-40 -mb-20 border-b text-white transition-colors duration-300 lg:-mb-22 ${
          solid ? "border-transparent bg-ink" : "border-white/25 bg-transparent"
        }`}
      >
        <Container className="flex h-20 items-center justify-between gap-6 lg:h-22">
          <div className="flex h-full items-center gap-7 xl:gap-12">
            <Logo />
            <nav aria-label="Main" className="hidden h-full lg:block">
              <ul className="flex h-full items-center gap-5 text-base xl:gap-9 xl:text-[17px]">
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  const linkClass = `underline-offset-8 hover:underline ${active ? "underline" : ""}`;

                  if (link.href !== "/services") {
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          className={linkClass}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={link.href}
                      className="flex h-full items-center gap-1"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                      }}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setServicesOpen(false)}
                        className={linkClass}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Show services"
                        aria-expanded={servicesOpen}
                        aria-controls="services-menu"
                        onClick={() => setServicesOpen((open) => !open)}
                        className="p-1"
                      >
                        <ChevronDown
                          size={16}
                          strokeWidth={1.75}
                          className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {servicesOpen && (
                        <div
                          id="services-menu"
                          className="absolute inset-x-0 top-full bg-white pt-8 pb-14 text-ink shadow-[0_100vh_0_100vh_rgb(0_0_0/0.55)] [clip-path:inset(0_0_-100vh_0)]"
                        >
                          <Container className="grid grid-cols-3 gap-x-12">
                            {SERVICES.map((service) => (
                              <ArrowLink
                                key={service.slug}
                                href={`/services#${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                              >
                                {service.name}
                              </ArrowLink>
                            ))}
                          </Container>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <Link
            href="/contact"
            className="hidden rounded-full bg-white px-5 py-3.5 text-[15px] font-medium whitespace-nowrap text-ink transition-colors hover:bg-mint active:scale-[0.98] lg:block xl:px-7"
          >
            Schedule a Consultation
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2 flex size-11 items-center justify-center lg:hidden"
          >
            {menuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </Container>

        {menuOpen && (
          <div className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-white pb-28 text-ink lg:hidden">
            <Container className="pt-4">
              {NAV_LINKS.map((link) => (
                <ArrowLink key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </ArrowLink>
              ))}
              <Button href={`tel:${BUSINESS.phoneTel}`} variant="dark" className="mt-8 w-full">
                {`Call ${BUSINESS.phoneDisplay}`}
              </Button>
            </Container>
          </div>
        )}
      </header>
    </>
  );
}
