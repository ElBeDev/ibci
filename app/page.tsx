import Image from "next/image";
import {
  Building2,
  CalendarCheck,
  Check,
  Landmark,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { CtaBand } from "@/components/CtaBand";
import { BUSINESS } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";

const SITUATIONS = [
  { tag: "Individuals", text: "I have W-2 income plus a side business and I'm not sure how it all fits together." },
  { tag: "Self-employed", text: "I'm an independent contractor and quarterly taxes have gotten away from me." },
  { tag: "Small business", text: "My books are behind and tax season is coming faster than I'd like.", highlight: true },
  { tag: "Planning ahead", text: "I'm expecting a big income change next year and want to plan for it now." },
  { tag: "Estates & trusts", text: "I've been named executor for a family member and I don't know what needs to be filed." },
  { tag: "Second opinion", text: "I filed with software for years and I'd like a professional to look things over." },
  { tag: "New business", text: "I just formed an LLC and I want to start off organized from day one." },
  { tag: "Complex filing", text: "Multiple income sources, investments, and a rental. I need someone who gets it." },
];

const AUDIENCES = [
  {
    icon: User,
    title: "For Individuals",
    lead: "Personal tax preparation with a professional you can actually talk to.",
    items: [
      "Annual federal & state returns",
      "Multiple income sources",
      "Self-employed & freelance income",
      "Tax planning conversations",
      "Estate & trust-related matters",
    ],
    href: "/individuals",
    cta: "Schedule a Tax Consultation",
  },
  {
    icon: Building2,
    title: "For Businesses",
    lead: "Year-round support for small business owners, not a once-a-year filing.",
    items: [
      "Business tax preparation",
      "Bookkeeping & accounting support",
      "Proactive tax planning",
      "Financial organization",
      "A consistent point of contact",
    ],
    href: "/businesses",
    cta: "Talk With Us About Your Business",
    featured: true,
  },
  {
    icon: Landmark,
    title: "Estates & Trusts",
    lead: "Discreet help with the tax side of administering an estate or trust.",
    items: [
      "Estate & trust tax filings",
      "Executor & trustee guidance",
      "Beneficiary tax questions",
      "Coordination with your attorney",
      "Ongoing trust-related matters",
    ],
    href: "/services#estate-trust-tax-support",
    cta: "Discuss Your Situation",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 sm:pt-24">
        <Container className="relative z-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-3.5 py-1.5 text-xs font-semibold text-forest-950">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-500" />
            Atlanta, Georgia &middot; Established 1998
          </span>
          <h1 className="mt-6 max-w-4xl text-[40px] leading-[1.05] font-extrabold tracking-tight text-forest-950 sm:text-6xl lg:text-[72px]">
            Tax &amp; Accounting Guidance You Can Actually Trust
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
            Personalized tax preparation, planning, and accounting support for
            individuals and businesses in Atlanta and beyond, from an
            established firm, not a faceless platform.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" variant="lime" size="lg">
              Schedule a Consultation
            </Button>
            <Button href={`tel:${BUSINESS.phoneTel}`} variant="outline" size="lg">
              {BUSINESS.phoneDisplay}
            </Button>
          </div>
        </Container>

        {/* Widget cards on a green band */}
        <div className="relative mt-16 sm:mt-20">
          <div className="absolute inset-x-0 bottom-0 h-[62%] bg-linear-to-b from-forest-800 to-forest-950" />
          <Container className="relative">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* Consultation card */}
              <div className="rounded-3xl border border-cream-300 bg-cream-50 p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-forest-950">
                    Initial Consultation
                  </span>
                  <span className="rounded-full bg-lime-400 px-2.5 py-1 text-[11px] font-bold text-forest-950">
                    By appointment
                  </span>
                </div>
                <p className="mt-7 text-[11px] font-semibold text-ink-500 uppercase">
                  Office
                </p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight text-forest-950">
                  {BUSINESS.addressLine1}
                </p>
                <p className="text-sm text-ink-500">
                  {BUSINESS.addressCity}, {BUSINESS.addressState} {BUSINESS.addressZip}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-cream-300 pt-4">
                  <span className="flex items-center gap-2 text-sm font-semibold text-forest-950">
                    <Phone size={14} strokeWidth={2.25} />
                    {BUSINESS.phoneDisplay}
                  </span>
                  <CalendarCheck size={18} className="text-forest-700" />
                </div>
              </div>

              {/* Services checklist card */}
              <div className="rounded-3xl border border-cream-300 bg-cream-50 p-6 shadow-card">
                <span className="text-[13px] font-bold text-forest-950">
                  What We Handle
                </span>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {[
                    "Individual tax preparation",
                    "Business tax preparation",
                    "Tax planning",
                    "Accounting & bookkeeping",
                    "Estate & trust tax support",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-cream-100 px-3.5 py-2.5 text-sm font-semibold text-forest-950"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-forest-900 text-lime-400">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Since 1998 ring card */}
              <div className="rounded-3xl border border-cream-300 bg-cream-50 p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-forest-950">
                    Who We Serve
                  </span>
                  <span className="rounded-full border border-cream-300 px-2.5 py-1 text-[11px] font-semibold text-ink-500">
                    Atlanta, GA
                  </span>
                </div>
                <div className="relative mx-auto mt-5 h-36 w-36">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#eceee6" strokeWidth="14" />
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#14291f" strokeWidth="14" strokeDasharray="120 301.6" strokeLinecap="butt" />
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#2e6349" strokeWidth="14" strokeDasharray="100 301.6" strokeDashoffset="-124" />
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#d4f068" strokeWidth="14" strokeDasharray="60 301.6" strokeDashoffset="-228" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[11px] font-semibold text-ink-500">Since</span>
                    <span className="text-2xl font-extrabold tracking-tight text-forest-950">
                      {BUSINESS.foundedYear}
                    </span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {[
                    { label: "Individuals", color: "bg-forest-900" },
                    { label: "Businesses", color: "bg-forest-600" },
                    { label: "Estates", color: "bg-lime-400" },
                  ].map((l) => (
                    <div key={l.label} className="flex flex-col items-center gap-1.5">
                      <span className={`h-1.5 w-1.5 rounded-full ${l.color}`} />
                      <span className="text-[11px] font-semibold text-ink-500">{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
          <div className="h-16 bg-forest-950 sm:h-20" />
        </div>
      </section>

      {/* Intro with photo + floating badges */}
      <section className="py-24 sm:py-32">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              title="Professional support from someone who knows your situation"
              description={`${BUSINESS.legalName} is an Atlanta-based professional services firm, established in Georgia in ${BUSINESS.foundedYear}. Every client's finances are different, so our approach starts with understanding the circumstances behind the numbers.`}
            />
            <div className="mt-8">
              <Button href="/about" variant="lime" arrow>
                About the firm
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-4/5 overflow-hidden rounded-4xl sm:aspect-5/4">
              <Image
                src={IMAGES.consultation.src}
                alt={IMAGES.consultation.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -left-3 top-8 rounded-2xl border border-cream-300 bg-cream-50 p-4 shadow-float sm:-left-8">
              <p className="text-2xl font-extrabold tracking-tight text-forest-950">
                {BUSINESS.foundedYear}
              </p>
              <p className="mt-0.5 max-w-36 text-xs leading-snug text-ink-500">
                Established as a Georgia corporation
              </p>
            </div>
            <div className="absolute -right-3 bottom-8 rounded-2xl bg-lime-400 p-4 shadow-float sm:-right-8">
              <p className="flex items-center gap-1.5 text-sm font-extrabold text-forest-950">
                <MapPin size={15} strokeWidth={2.5} />
                Atlanta, GA
              </p>
              <p className="mt-0.5 max-w-40 text-xs leading-snug text-forest-900/75">
                In-person service at our office in the city
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Services accordion + how it works */}
      <section className="pb-24 sm:pb-32">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading title="Financial services built around your needs" />
            <Button href="/services" variant="outline" arrow className="self-start sm:self-auto">
              Explore services
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ServicesAccordion />

            <div className="flex flex-col rounded-3xl bg-lime-400 p-7 sm:p-9">
              <p className="text-[13px] font-bold text-forest-950">How it works</p>
              <ol className="mt-8 flex flex-col gap-6">
                {[
                  ["Schedule a consultation", "Call the office or send a request online. We'll set a time that works for you."],
                  ["We review your situation", "Bring your questions and documents. We listen first, then explain what applies to you."],
                  ["You get a clear plan", "Whether it's a single return or ongoing support, you'll know exactly what happens next."],
                ].map(([title, text], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest-900 text-[13px] font-bold text-lime-400">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-[15px] font-bold text-forest-950">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-forest-900/75">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-auto pt-10">
                <div className="h-2 w-full overflow-hidden rounded-full bg-forest-900/15">
                  <div className="h-full w-1/3 rounded-full bg-forest-900" />
                </div>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold text-forest-950">
                    Step one takes five minutes.
                  </p>
                  <Button href="/contact" variant="dark">
                    Schedule a Consultation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Situations — dark band */}
      <section className="bg-forest-950 py-24 sm:py-32">
        <Container className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="light"
            title="Situations we help with every season"
          />
          <p className="max-w-sm text-sm leading-relaxed text-cream-50/60">
            If any of these sound familiar, a short conversation is usually the
            fastest way to understand what your situation actually needs.
          </p>
        </Container>
        <div className="no-scrollbar mt-12 flex snap-x gap-4 overflow-x-auto px-6 sm:px-8 lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-4 lg:px-10">
          {SITUATIONS.map((s) => (
            <div
              key={s.text}
              className={`flex w-70 shrink-0 snap-start flex-col rounded-3xl p-6 lg:w-auto ${
                s.highlight
                  ? "bg-lime-400 text-forest-950"
                  : "bg-forest-900 text-cream-50 ring-1 ring-cream-50/10"
              }`}
            >
              <span
                className={`text-3xl leading-none font-extrabold ${
                  s.highlight ? "text-forest-900/40" : "text-lime-400/70"
                }`}
              >
                &ldquo;
              </span>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed font-semibold">
                {s.text}
              </p>
              <span
                className={`mt-6 inline-flex w-fit rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  s.highlight ? "bg-forest-900 text-lime-400" : "bg-cream-50/10 text-cream-50"
                }`}
              >
                {s.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Audience cards */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            align="center"
            title="Who we work with"
            description="No published price list, because no two situations are alike. Every engagement starts with a conversation about what you actually need."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {AUDIENCES.map(({ icon: Icon, ...a }) => (
              <div
                key={a.title}
                className={`flex flex-col rounded-3xl p-7 sm:p-8 ${
                  a.featured
                    ? "bg-forest-900 text-cream-50"
                    : "border border-cream-300 bg-cream-50 text-forest-950"
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    a.featured ? "bg-lime-400 text-forest-950" : "bg-cream-200 text-forest-900"
                  }`}
                >
                  <Icon size={18} strokeWidth={2} />
                </span>
                <h3 className="mt-6 text-xl font-extrabold tracking-tight">{a.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${a.featured ? "text-cream-50/70" : "text-ink-500"}`}>
                  {a.lead}
                </p>
                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {a.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
                      <Check
                        size={15}
                        strokeWidth={2.75}
                        className={a.featured ? "text-lime-400" : "text-forest-700"}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button
                    href={a.href}
                    variant={a.featured ? "lime" : "dark"}
                    className="w-full"
                  >
                    {a.cta}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

