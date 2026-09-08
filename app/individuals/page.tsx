import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Individual Tax Preparation Atlanta, GA",
  description:
    "Personal tax preparation and tax planning in Atlanta, GA. Professional support for annual filings, multiple income sources, self-employed individuals, and estate or trust-related tax matters.",
};

const SITUATIONS = [
  {
    title: "Annual Tax Filing",
    description:
      "Straightforward, accurate preparation of your yearly federal and state tax return.",
  },
  {
    title: "Tax Planning",
    description:
      "Forward-looking conversations about your income and deductions, so filing season holds fewer surprises.",
  },
  {
    title: "Complex Tax Situations",
    description:
      "Personalized attention when your filing involves more than a single W-2 and the standard deduction.",
  },
  {
    title: "Multiple Income Sources",
    description:
      "Coordinating W-2 wages, freelance income, investments, and other sources into one accurate return.",
  },
  {
    title: "Self-Employed Individuals",
    description:
      "Guidance for independent contractors and sole proprietors navigating self-employment tax obligations.",
  },
  {
    title: "Estate & Trust-Related Situations",
    description:
      "Support with the individual tax matters that can arise from serving as an executor, trustee, or beneficiary.",
  },
];

export default function IndividualsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950">
        <Image
          src={IMAGES.individuals.src}
          alt={IMAGES.individuals.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-950/95 to-navy-950/70" />
        <Container className="relative py-20 sm:py-28">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold-400 uppercase">
            For Individuals
          </p>
          <h1 className="mt-6 max-w-2xl font-serif text-4xl leading-tight text-ivory-50 sm:text-5xl">
            Individual Tax Preparation in Atlanta, GA
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Personal tax preparation and planning for Atlanta-area
            individuals who want a professional they can talk to directly
            about their tax situation.
          </p>
          <div className="mt-10">
            <Button href="/contact" variant="primary">
              Schedule a Tax Consultation
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="How We Help"
            title="Support for Every Stage of Your Tax Situation"
            description="From a simple annual return to more complex, multi-source filings, we work with individuals throughout Atlanta and the surrounding area."
          />
          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {SITUATIONS.map((item) => (
              <div key={item.title} className="flex gap-3">
                <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-gold-600" strokeWidth={1.75} />
                <div>
                  <h3 className="font-medium text-navy-950">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ivory-200/60 py-24 sm:py-28">
        <Container className="mx-auto max-w-3xl text-center">
          <SectionHeading
            eyebrow="Please Note"
            title="Personalized Guidance, Not Generic Advice"
            align="center"
            description="Every individual tax situation is different. Rather than providing specific tax advice online, we discuss your circumstances directly so any guidance reflects your actual situation."
          />
        </Container>
      </section>

      <section className="bg-navy-950 py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-serif text-3xl text-ivory-50 sm:text-4xl">
            Ready to Discuss Your Tax Situation?
          </h2>
          <Button href="/contact" variant="primary">
            Schedule a Tax Consultation
          </Button>
        </Container>
      </section>
    </>
  );
}
