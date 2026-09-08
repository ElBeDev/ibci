import { CalendarCheck, MapPin, Phone, ShieldCheck, type LucideIcon } from "lucide-react";
import { Container } from "./Container";
import { Button } from "./Button";
import { BUSINESS } from "@/lib/site-data";

export function CtaBand({
  title = "Let's talk about your tax & accounting needs",
  description = "Have questions about your taxes, accounting, or planning? Contact our office to discuss how we can help.",
  primaryLabel = "Schedule a Consultation",
  primaryHref = "/contact",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <div className="relative overflow-hidden rounded-[40px] bg-linear-to-b from-forest-800 to-forest-950 px-6 py-20 text-center sm:py-28">
          <Pill className="left-8 top-10" icon={ShieldCheck}>
            Confidential
          </Pill>
          <Pill className="right-10 top-14" icon={CalendarCheck}>
            By appointment
          </Pill>
          <Pill className="bottom-12 left-16" icon={MapPin}>
            Atlanta, GA
          </Pill>
          <Pill className="bottom-10 right-8" icon={Phone}>
            {BUSINESS.phoneDisplay}
          </Pill>

          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-cream-50 sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-cream-50/70 sm:text-base">
            {description}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={primaryHref} variant="lime" size="lg">
              {primaryLabel}
            </Button>
            <Button href={`tel:${BUSINESS.phoneTel}`} variant="outline-light" size="lg">
              Call {BUSINESS.phoneDisplay}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Pill({
  icon: Icon,
  children,
  className,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
  className: string;
}) {
  return (
    <span
      className={`absolute hidden items-center gap-2 rounded-full bg-cream-50 px-3.5 py-2 text-xs font-bold text-forest-950 shadow-float md:flex ${className}`}
    >
      <Icon size={14} strokeWidth={2.5} className="text-forest-700" />
      {children}
    </span>
  );
}
