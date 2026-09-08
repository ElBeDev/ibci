import Link from "next/link";
import {
  BookOpenCheck,
  Building2,
  Calculator,
  Compass,
  MessageSquareText,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { ArrowRight } from "lucide-react";
import type { Service, ServiceSlug } from "@/lib/site-data";

const ICONS: Record<ServiceSlug, LucideIcon> = {
  "individual-tax-preparation": Calculator,
  "business-tax-preparation": Building2,
  "tax-planning": Compass,
  "accounting-bookkeeping": BookOpenCheck,
  "estate-trust-tax-support": ScrollText,
  "tax-consultation": MessageSquareText,
};

export function ServiceCard({ service }: { service: Service }) {
  const Icon = ICONS[service.slug];
  return (
    <div className="group flex h-full flex-col rounded-sm border border-navy-900/10 bg-ivory-50 p-8 shadow-soft transition-shadow hover:shadow-lifted">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950/5 text-navy-900">
        <Icon size={22} strokeWidth={1.75} />
      </div>
      <h3 className="mt-6 font-serif text-xl text-navy-950">{service.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500">
        {service.shortDescription}
      </p>
      <Link
        href={`/services#${service.slug}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-600 transition-colors group-hover:text-gold-700"
      >
        View Full Details
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
