import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SplitSection } from "@/components/SplitSection";
import { TopicGrid } from "@/components/TopicGrid";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Small Business Tax Preparation Atlanta, GA",
  description:
    "Business tax preparation, tax planning, bookkeeping, and accounting support for small businesses, entrepreneurs, and independent professionals in Atlanta, Georgia.",
};

const SUPPORT_AREAS = [
  {
    title: "Business tax preparation",
    description:
      "Preparation of business tax returns and supporting schedules, handled with attention to your entity type and situation.",
  },
  {
    title: "Tax planning",
    description:
      "Proactive discussions about upcoming decisions and their likely tax impact, so you can plan with more confidence.",
  },
  {
    title: "Bookkeeping",
    description:
      "Consistent, organized bookkeeping support to keep your financial records accurate throughout the year.",
  },
  {
    title: "Accounting support",
    description:
      "Ongoing accounting assistance to help you understand where your business stands financially.",
  },
  {
    title: "Financial organization",
    description:
      "Help bringing structure to recordkeeping that has fallen behind or was never fully organized.",
  },
  {
    title: "Year-round support",
    description:
      "A consistent point of contact for questions, not just a once-a-year filing relationship.",
  },
];

export default function BusinessesPage() {
  return (
    <>
      <PageHero
        kicker="For businesses"
        title="Small business tax and accounting in Atlanta"
        crumb="Businesses"
      />

      <SplitSection id="content" title="Organized support for growing businesses">
        <p>
          Tax preparation, planning, bookkeeping, and accounting support for small
          business owners, entrepreneurs, and independent professionals in the
          Atlanta area.
        </p>
        <p>
          Whether you&rsquo;re filing for the first time or looking for a more
          consistent accounting relationship, we work with small businesses
          throughout Atlanta.
        </p>
        <div className="relative aspect-3/2 overflow-hidden">
          <Image
            src={IMAGES.smallBusiness.src}
            alt={IMAGES.smallBusiness.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </SplitSection>

      <TopicGrid title="Where we can help" topics={SUPPORT_AREAS} />

      <SplitSection title="Small business owners and independent professionals">
        <p>
          We work with sole proprietors, small business owners, entrepreneurs, and
          independent professionals who want a consistent, knowledgeable point of
          contact for their tax and accounting needs.
        </p>
      </SplitSection>

      <CtaBand title="Let's talk about your business." />
    </>
  );
}
