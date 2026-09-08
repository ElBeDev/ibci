"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpenCheck,
  Building2,
  Compass,
  FileText,
  MessageSquareText,
  Minus,
  Plus,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, type ServiceSlug } from "@/lib/site-data";

const ICONS: Record<ServiceSlug, LucideIcon> = {
  "individual-tax-preparation": FileText,
  "business-tax-preparation": Building2,
  "tax-planning": Compass,
  "accounting-bookkeeping": BookOpenCheck,
  "estate-trust-tax-support": ScrollText,
  "tax-consultation": MessageSquareText,
};

export function ServicesAccordion() {
  const [active, setActive] = useState<ServiceSlug>(SERVICES[0].slug);

  return (
    <div className="flex flex-col gap-2.5">
      {SERVICES.map((service) => {
        const Icon = ICONS[service.slug];
        const open = service.slug === active;
        return (
          <div
            key={service.slug}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              open
                ? "border-cta bg-cta text-cta-text"
                : "border-cream-300 bg-cream-50 text-heading hover:border-ink-900/25"
            }`}
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setActive(service.slug)}
              className="flex w-full items-center gap-4 px-5 py-4 text-left"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  open ? "bg-cta-accent text-cta" : "bg-cream-200 text-heading"
                }`}
              >
                <Icon size={17} strokeWidth={2} />
              </span>
              <span className="flex-1 text-[15px] font-bold">{service.name}</span>
              {open ? (
                <Minus size={18} strokeWidth={2.25} className="text-cta-accent" />
              ) : (
                <Plus size={18} strokeWidth={2.25} className="text-ink-500" />
              )}
            </button>
            {open && (
              <div className="px-5 pb-5 pl-17">
                <p className="text-sm leading-relaxed text-cta-text/75">
                  {service.shortDescription}
                </p>
                <Link
                  href={`/services#${service.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-cta-accent hover:underline"
                >
                  View full details
                  <ArrowUpRight size={15} strokeWidth={2.25} />
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
