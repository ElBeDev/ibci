import type { Metadata } from "next";
import {
  BookOpenCheck,
  Building2,
  Calculator,
  Compass,
  MessageSquareText,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { SERVICES, type ServiceSlug } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Tax & Accounting Services in Atlanta, GA",
  description:
    "Individual tax preparation, business tax preparation, tax planning, accounting, bookkeeping, and estate & trust tax support in Atlanta, Georgia.",
};

const ICONS: Record<ServiceSlug, LucideIcon> = {
  "individual-tax-preparation": Calculator,
  "business-tax-preparation": Building2,
  "tax-planning": Compass,
  "accounting-bookkeeping": BookOpenCheck,
  "estate-trust-tax-support": ScrollText,
  "tax-consultation": MessageSquareText,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy-950 py-20 sm:py-28">
        <Container>
          <p className="text-xs font-semibold tracking-[0.25em] text-gold-400 uppercase">
            Services
          </p>
          <h1 className="mt-6 max-w-2xl font-serif text-4xl leading-tight text-ivory-50 sm:text-5xl">
            Financial Services Built Around Your Needs
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            A full range of tax and accounting services for individuals and
            businesses in Atlanta, handled with the same professional care
            from year to year.
          </p>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container className="flex flex-col gap-20">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.slug];
            return (
              <div
                key={service.slug}
                id={service.slug}
                className="grid scroll-mt-28 grid-cols-1 gap-10 border-b border-navy-900/10 pb-16 last:border-0 last:pb-0 lg:grid-cols-[auto_1fr]"
              >
                <div className="flex items-start gap-4 lg:flex-col lg:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy-950/5 text-navy-900">
                    <Icon size={26} strokeWidth={1.75} />
                  </div>
                  <span className="font-serif text-3xl text-ivory-300 lg:mt-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-navy-950 sm:text-3xl">
                    {service.name}
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-500">
                    {service.whatItIs}
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase">
                        Who It&rsquo;s For
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-700">
                        {service.whoItsFor}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.2em] text-gold-600 uppercase">
                        Typical Situations
                      </p>
                      <ul className="mt-3 flex flex-col gap-2">
                        {service.typicalSituations.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm leading-relaxed text-ink-700"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Button href="/contact" variant="ghost">
                      Discuss Your Situation
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <section className="bg-ivory-200/60 py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <SectionHeading
            title="Not Sure Which Service You Need?"
            description="A short conversation is often the easiest way to understand what your situation requires."
            align="center"
          />
          <Button href="/contact" variant="primary">
            Schedule a Consultation
          </Button>
        </Container>
      </section>
    </>
  );
}
