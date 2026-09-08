import Image from "next/image";
import { Building2, Check, Landmark, User } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesAccordion } from "@/components/ServicesAccordion";
import { CtaBand } from "@/components/CtaBand";
import { BUSINESS } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";

const FACTS = [
  {
    label: "Established 1998",
    text: "Formed as a Georgia corporation and based in Atlanta ever since.",
  },
  {
    label: BUSINESS.addressLine1,
    text: `${BUSINESS.addressCity}, ${BUSINESS.addressState} ${BUSINESS.addressZip}. In-person appointments at the office.`,
  },
  {
    label: "Individuals and businesses",
    text: "Personal returns, small business accounting, and estate or trust tax matters.",
  },
];

const HOW_IT_WORKS = [
  ["Schedule a consultation", "Call the office or send a request online. We'll set a time that works for you."],
  ["We review your situation", "Bring your questions and documents. We listen first, then explain what applies to you."],
  ["You get a clear plan", "Whether it's a single return or ongoing support, you'll know exactly what happens next."],
];

type Tone = "dark" | "light" | "lime";

const SITUATIONS: { tag: string; text: string; tone: Tone }[] = [
  { tag: "Individuals", text: "I have W-2 income plus a side business and I'm not sure how it all fits together.", tone: "light" },
  { tag: "Self-employed", text: "I'm an independent contractor and quarterly taxes have gotten away from me.", tone: "dark" },
  { tag: "Small business", text: "My books are behind and tax season is coming faster than I'd like.", tone: "lime" },
  { tag: "Planning ahead", text: "I'm expecting a big income change next year and want to plan for it now.", tone: "light" },
  { tag: "Estates and trusts", text: "I've been named executor for a family member and I don't know what needs to be filed.", tone: "dark" },
  { tag: "Second opinion", text: "I filed with software for years and I'd like a professional to look things over.", tone: "light" },
  { tag: "New business", text: "I just formed an LLC and I want to start off organized from day one.", tone: "light" },
  { tag: "Complex filing", text: "Multiple income sources, investments, and a rental. I need someone who gets it.", tone: "dark" },
];

const TONE_CLASSES: Record<Tone, { card: string; tag: string }> = {
  dark: { card: "bg-forest-900 text-paper", tag: "text-lime-400" },
  light: { card: "border border-cream-300 bg-cream-50 text-heading", tag: "text-mark" },
  lime: { card: "bg-lime-300 text-forest-950", tag: "text-forest-700" },
};

const INDIVIDUAL_ITEMS = [
  "Annual federal and state returns",
  "Multiple income sources",
  "Self-employed and freelance income",
  "Tax planning conversations",
];

const BUSINESS_ITEMS = [
  "Business tax preparation",
  "Bookkeeping and accounting support",
  "Proactive tax planning",
  "A consistent point of contact all year",
];

const ESTATE_ITEMS = [
  "Estate and trust tax filings",
  "Executor and trustee guidance",
  "Coordination with your attorney",
];

export default function HomePage() {
  return (
    <>
      <section className="pt-10 pb-16 sm:pt-16 sm:pb-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <h1 className="max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight text-heading sm:text-5xl">
              Tax &amp; Accounting Guidance You Can Actually Trust
            </h1>
            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-ink-500 sm:text-lg">
              Personalized tax preparation, planning, and accounting support for
              individuals and businesses in Atlanta, from an established local
              firm.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="primary" size="lg">
                Schedule a Consultation
              </Button>
              <Button href={`tel:${BUSINESS.phoneTel}`} variant="outline" size="lg">
                Call {BUSINESS.phoneDisplay}
              </Button>
            </div>
          </div>
          <div className="relative aspect-5/4 overflow-hidden rounded-4xl lg:col-span-4 lg:aspect-4/5">
            <Image
              src={IMAGES.consultation.src}
              alt={IMAGES.consultation.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <dl className="grid grid-cols-1 gap-8 border-y border-cream-300 py-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-cream-300">
            {FACTS.map((fact) => (
              <div key={fact.label} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <dt className="text-[15px] font-bold text-heading">{fact.label}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink-500">{fact.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading
            size="lg"
            title="Professional support from someone who knows your situation"
            description={`${BUSINESS.legalName} was established in Atlanta in ${BUSINESS.foundedYear}. Every client's finances are different, so we start with the circumstances behind the numbers.`}
          />
          <div className="mt-8">
            <Button href="/about" variant="outline" arrow>
              About the firm
            </Button>
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading title="Financial services built around your needs" />
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ServicesAccordion />

            <div className="flex flex-col rounded-3xl bg-lime-400 p-7 sm:p-9">
              <h3 className="text-xl font-extrabold tracking-tight text-forest-950">
                How it works
              </h3>
              <ul className="mt-6 divide-y divide-forest-900/15">
                {HOW_IT_WORKS.map(([title, text]) => (
                  <li key={title} className="py-5 first:pt-0">
                    <p className="text-[15px] font-bold text-forest-950">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-forest-900/80">{text}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <Button href="/contact" variant="forest">
                  Schedule a Consultation
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading
            title="Situations we help with every season"
            description="If any of these sound familiar, a short conversation is usually the fastest way to understand what your situation actually needs."
          />
        </Container>
        <div className="no-scrollbar mt-12 flex snap-x gap-4 overflow-x-auto px-6 sm:px-8 lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-4 lg:px-10">
          {SITUATIONS.map((s) => {
            const tone = TONE_CLASSES[s.tone];
            return (
              <div
                key={s.text}
                className={`flex w-70 shrink-0 snap-start flex-col rounded-3xl p-6 lg:w-auto ${tone.card}`}
              >
                <p className={`text-[12px] font-bold ${tone.tag}`}>{s.tag}</p>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed font-semibold">
                  {s.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading
            title="Who we work with"
            description="No published price list, because no two situations are alike. Every engagement starts with a conversation about what you actually need."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-3xl bg-forest-900 text-paper lg:col-span-7 lg:row-span-2">
              <div className="relative aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[46%]">
                <Image
                  src={IMAGES.smallBusiness.src}
                  alt={IMAGES.smallBusiness.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col p-7 sm:p-9 lg:min-h-120 lg:max-w-[54%]">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lime-400 text-forest-950">
                  <Building2 size={18} strokeWidth={2} />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight">For businesses</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">
                  Year-round support for small business owners, not a once-a-year
                  filing.
                </p>
                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {BUSINESS_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
                      <Check size={15} strokeWidth={2.75} className="text-lime-400" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href="/businesses" variant="primary" arrow>
                    For businesses
                  </Button>
                </div>
              </div>
            </div>

            <AudienceCard
              icon={User}
              title="For individuals"
              lead="Personal tax preparation with a professional you can actually talk to."
              items={INDIVIDUAL_ITEMS}
              href="/individuals"
              cta="For individuals"
              className="border border-cream-300 bg-cream-50 text-heading"
              iconClass="bg-cream-200 text-heading"
              checkClass="text-mark"
              leadClass="text-ink-500"
            />
            <AudienceCard
              icon={Landmark}
              title="Estates and trusts"
              lead="Discreet help with the tax side of administering an estate or trust."
              items={ESTATE_ITEMS}
              href="/services#estate-trust-tax-support"
              cta="Estate and trust support"
              className="bg-lime-300 text-forest-950"
              iconClass="bg-forest-900 text-lime-400"
              checkClass="text-forest-700"
              leadClass="text-forest-900/80"
              buttonVariant="forest"
            />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

function AudienceCard({
  icon: Icon,
  title,
  lead,
  items,
  href,
  cta,
  className,
  iconClass,
  checkClass,
  leadClass,
  buttonVariant = "outline",
}: {
  icon: typeof User;
  title: string;
  lead: string;
  items: string[];
  href: string;
  cta: string;
  className: string;
  iconClass: string;
  checkClass: string;
  leadClass: string;
  buttonVariant?: "outline" | "forest";
}) {
  return (
    <div className={`flex flex-col rounded-3xl p-7 lg:col-span-5 ${className}`}>
      <span className={`flex h-10 w-10 items-center justify-center rounded-full ${iconClass}`}>
        <Icon size={18} strokeWidth={2} />
      </span>
      <h3 className="mt-5 text-xl font-extrabold tracking-tight">{title}</h3>
      <p className={`mt-2 text-sm leading-relaxed ${leadClass}`}>{lead}</p>
      <ul className="mt-5 flex flex-1 flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
            <Check size={15} strokeWidth={2.75} className={checkClass} />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <Button href={href} variant={buttonVariant} arrow>
          {cta}
        </Button>
      </div>
    </div>
  );
}
