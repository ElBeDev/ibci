import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Individual Tax Preparation Atlanta, GA",
  description:
    "Personal tax preparation and tax planning in Atlanta, GA. Professional support for annual filings, multiple income sources, self-employed individuals, and estate or trust-related tax matters.",
};

const SITUATIONS = [
  {
    title: "Annual tax filing",
    description:
      "Straightforward, accurate preparation of your yearly federal and state tax return.",
  },
  {
    title: "Tax planning",
    description:
      "Forward-looking conversations about your income and deductions, so filing season holds fewer surprises.",
  },
  {
    title: "Complex tax situations",
    description:
      "Personalized attention when your filing involves more than a single W-2 and the standard deduction.",
  },
  {
    title: "Multiple income sources",
    description:
      "Coordinating W-2 wages, freelance income, investments, and other sources into one accurate return.",
  },
  {
    title: "Self-employed individuals",
    description:
      "Guidance for independent contractors and sole proprietors navigating self-employment tax obligations.",
  },
  {
    title: "Estate & trust-related situations",
    description:
      "Support with the individual tax matters that can arise from serving as an executor, trustee, or beneficiary.",
  },
];

export default function IndividualsPage() {
  return (
    <>
      <section className="pt-16 pb-20 sm:pt-24 sm:pb-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="For individuals"
              size="lg"
              title="Individual tax preparation in Atlanta, GA"
              description="Personal tax preparation and planning for Atlanta-area individuals who want a professional they can talk to directly about their tax situation."
            />
            <div className="mt-8">
              <Button href="/contact" variant="lime" size="lg">
                Schedule a Tax Consultation
              </Button>
            </div>
          </div>
          <div className="relative aspect-4/5 overflow-hidden rounded-4xl sm:aspect-5/4">
            <Image
              src={IMAGES.individuals.src}
              alt={IMAGES.individuals.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading
            eyebrow="How we help"
            title="Support for every stage of your tax situation"
            description="From a simple annual return to more complex, multi-source filings, we work with individuals throughout Atlanta and the surrounding area."
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SITUATIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-cream-300 bg-cream-50 p-6"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-900 text-lime-400">
                  <Check size={14} strokeWidth={3} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-tight text-forest-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <div className="rounded-3xl bg-lime-400 p-8 sm:p-12">
            <p className="text-[13px] font-bold text-forest-950">Please note</p>
            <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">
              Personalized guidance, not generic advice
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-forest-900/80">
              Every individual tax situation is different. Rather than providing
              specific tax advice online, we discuss your circumstances directly
              so any guidance reflects your actual situation.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ready to discuss your tax situation?"
        primaryLabel="Schedule a Tax Consultation"
      />
    </>
  );
}
