import type { Metadata } from "next";
import Image from "next/image";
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
    title: "Estate and trust matters",
    description:
      "Support with the individual tax matters that can arise from serving as an executor, trustee, or beneficiary.",
  },
];

export default function IndividualsPage() {
  return (
    <>
      <section className="pt-10 pb-20 sm:pt-16 sm:pb-28">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              size="lg"
              title="Individual tax preparation in Atlanta, GA"
              description="Personal tax preparation and planning for Atlanta-area individuals who want a professional they can talk to directly about their tax situation."
            />
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Schedule a Consultation
              </Button>
            </div>
          </div>
          <div className="relative aspect-5/4 overflow-hidden rounded-4xl lg:col-span-5">
            <Image
              src={IMAGES.individuals.src}
              alt={IMAGES.individuals.alt}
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
          <SectionHeading
            title="Support for every stage of your tax situation"
            description="From a simple annual return to more complex, multi-source filings, we work with individuals throughout Atlanta and the surrounding area."
          />
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {SITUATIONS.map((item) => (
              <div key={item.title} className="border-t border-cream-300 pt-6">
                <h3 className="text-lg font-extrabold tracking-tight text-heading">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-ink-500">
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
            <h2 className="max-w-xl text-3xl font-extrabold tracking-tight text-forest-950 sm:text-4xl">
              Personalized guidance, not generic advice
            </h2>
            <p className="mt-4 max-w-[65ch] text-[15px] leading-relaxed text-forest-900/80">
              Every individual tax situation is different. Rather than providing
              specific tax advice online, we discuss your circumstances directly
              so any guidance reflects your actual situation.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand title="Ready to discuss your tax situation?" />
    </>
  );
}
