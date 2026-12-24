import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLink } from "@/components/ArrowLink";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SplitSection } from "@/components/SplitSection";
import { BUSINESS } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "International Business Communications, Inc. is an Atlanta-based professional services firm providing tax preparation, tax planning, and accounting support for individuals and businesses, established in Georgia in 1998.",
};

const APPROACH_POINTS = [
  {
    title: "Individual circumstances",
    description:
      "Every client's financial situation is different. We take the time to understand the circumstances behind the numbers before recommending a path forward.",
  },
  {
    title: "Practical guidance",
    description:
      "Our focus is on clear, practical support, explaining what needs to be done and why, in terms that make sense.",
  },
  {
    title: "Discretion",
    description:
      "Financial and tax matters are personal. We handle every client relationship with the confidentiality it deserves.",
  },
  {
    title: "Long-term perspective",
    description:
      "We aim to build relationships that continue year after year, as a consistent resource for individuals and businesses alike.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="Who we are" title="Professional service built on experience" crumb="About" />

      <SplitSection id="content" title="An established Atlanta firm">
        <p>
          {BUSINESS.legalName} is an Atlanta-based professional services firm
          providing tax preparation, tax planning, and accounting support for
          individuals and businesses.
        </p>
        <p>
          The firm was formed as a Georgia corporation in {BUSINESS.foundedYear},
          with its principal office at {BUSINESS.addressLine1},{" "}
          {BUSINESS.addressCity}, {BUSINESS.addressState} {BUSINESS.addressZip}.{" "}
          {BUSINESS.registeredAgent} is the firm&rsquo;s registered agent and the
          professional publicly associated with the business.
        </p>
        <p>
          Over the years, the firm has provided tax preparation, tax planning,
          accounting support, and bookkeeping services to individuals and small
          businesses in the Atlanta area.
        </p>
      </SplitSection>

      <div className="relative aspect-4/3 sm:aspect-21/9">
        <Image
          src={IMAGES.atlantaSkyline.src}
          alt={IMAGES.atlantaSkyline.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <SplitSection
        title="Understanding the circumstances behind the numbers"
        below={
          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {APPROACH_POINTS.map(({ title, description }) => (
              <li key={title} className="border-t border-ink pt-5">
                <h3 className="text-[21px] leading-snug">{title}</h3>
                <p className="mt-3 text-[17px] leading-[1.55] text-body">{description}</p>
              </li>
            ))}
          </ul>
        }
      >
        <p>
          Our approach is centered around understanding each client&rsquo;s
          individual circumstances and providing practical, personalized support.
        </p>
      </SplitSection>

      <SplitSection tone="mist" title="Individuals and businesses, under one roof">
        <p>
          Whether you are filing an annual return or managing ongoing accounting
          needs for a business, you get the same level of professional attention.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8">
          <ArrowLink href="/individuals">For individuals</ArrowLink>
          <ArrowLink href="/businesses">For businesses</ArrowLink>
        </div>
      </SplitSection>

      <CtaBand title="Let's discuss your situation." />
    </>
  );
}
