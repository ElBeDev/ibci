import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SplitSection } from "@/components/SplitSection";
import { TopicGrid } from "@/components/TopicGrid";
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
      <PageHero
        kicker="For individuals"
        title="Individual tax preparation in Atlanta, GA"
        crumb="Individuals"
      />

      <SplitSection id="content" title="A professional you can talk to directly">
        <p>
          Personal tax preparation and planning for Atlanta-area individuals who
          want a professional they can talk to directly about their tax situation.
        </p>
        <p>
          From a simple annual return to more complex, multi-source filings, we
          work with individuals throughout Atlanta and the surrounding area.
        </p>
        <div className="relative aspect-3/2 overflow-hidden">
          <Image
            src={IMAGES.heroHome.src}
            alt={IMAGES.heroHome.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </SplitSection>

      <TopicGrid title="Support for every stage of your tax situation" topics={SITUATIONS} />

      <SplitSection title="Personalized guidance, not generic advice">
        <p>
          Every individual tax situation is different. Rather than providing
          specific tax advice online, we discuss your circumstances directly so
          any guidance reflects your actual situation.
        </p>
      </SplitSection>

      <CtaBand title="Ready to discuss your tax situation?" />
    </>
  );
}
