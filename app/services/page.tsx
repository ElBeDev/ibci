import type { Metadata } from "next";
import {
  BookOpenCheck,
  Building2,
  Compass,
  FileText,
  MessageSquareText,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { SERVICES, type ServiceSlug } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Tax & Accounting Services in Atlanta, GA",
  description:
    "Individual tax preparation, business tax preparation, tax planning, accounting, bookkeeping, and estate & trust tax support in Atlanta, Georgia.",
};

const ICONS: Record<ServiceSlug, LucideIcon> = {
  "individual-tax-preparation": FileText,
  "business-tax-preparation": Building2,
  "tax-planning": Compass,
  "accounting-bookkeeping": BookOpenCheck,
  "estate-trust-tax-support": ScrollText,
  "tax-consultation": MessageSquareText,
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-16 pb-16 sm:pt-24 sm:pb-20">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            size="lg"
            title="Financial services built around your needs"
            description="A full range of tax and accounting services for individuals and businesses in Atlanta, handled with the same professional care from year to year."
          />
          <Button href="/contact" variant="lime" size="lg" className="self-start">
            Schedule a Consultation
          </Button>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container className="flex flex-col gap-5">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.slug];
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="grid scroll-mt-24 grid-cols-1 gap-8 rounded-3xl border border-cream-300 bg-cream-50 p-7 sm:p-9 lg:grid-cols-12"
              >
                <div className="flex items-center gap-4 lg:col-span-4 lg:flex-col lg:items-start lg:gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-900 text-lime-400">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-[12px] font-bold text-ink-300">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-forest-950 sm:text-[28px]">
                      {service.name}
                    </h2>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-[15px] leading-relaxed text-ink-700">
                    {service.whatItIs}
                  </p>
                  <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="rounded-2xl bg-cream-100 p-5">
                      <p className="text-[12px] font-bold text-forest-700">Who it&rsquo;s for</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-700">
                        {service.whoItsFor}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-cream-100 p-5">
                      <p className="text-[12px] font-bold text-forest-700">Typical situations</p>
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {service.typicalSituations.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm leading-relaxed text-ink-700"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-7">
                    <Button href="/contact" variant="dark" arrow>
                      Discuss your situation
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <CtaBand
        title="Not sure which service you need?"
        description="A short conversation is often the easiest way to understand what your situation requires."
      />
    </>
  );
}
