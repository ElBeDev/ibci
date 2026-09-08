import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Eye, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { BUSINESS } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "International Business Communications, Inc. is an Atlanta-based professional services firm providing tax preparation, tax planning, and accounting support for individuals and businesses, established in Georgia in 1998.",
};

const APPROACH_POINTS = [
  {
    icon: Users,
    title: "Individual circumstances",
    description:
      "Every client's financial situation is different. We take the time to understand the circumstances behind the numbers before recommending a path forward.",
  },
  {
    icon: Eye,
    title: "Practical guidance",
    description:
      "Our focus is on clear, practical support, explaining what needs to be done and why, in terms that make sense.",
  },
  {
    icon: ShieldCheck,
    title: "Discretion",
    description:
      "Financial and tax matters are personal. We handle every client relationship with the confidentiality it deserves.",
  },
  {
    icon: BadgeCheck,
    title: "Long-term perspective",
    description:
      "We aim to build relationships that continue year after year, as a consistent resource for individuals and businesses alike.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-10 pb-20 sm:pt-16 sm:pb-28">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              size="lg"
              title="Professional service built on experience"
              description={`${BUSINESS.legalName} is an Atlanta-based professional services firm providing tax preparation, tax planning, and accounting support for individuals and businesses.`}
            />
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Schedule a Consultation
              </Button>
            </div>
          </div>
          <div className="relative aspect-5/4 overflow-hidden rounded-4xl lg:col-span-5">
            <Image
              src={IMAGES.about.src}
              alt={IMAGES.about.alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl bg-forest-900 p-8 text-paper sm:p-10 lg:col-span-7">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              An established Atlanta firm
            </h2>
            <p className="mt-5 max-w-[65ch] text-[15px] leading-relaxed text-paper/75">
              {BUSINESS.legalName} was formed as a Georgia corporation in{" "}
              {BUSINESS.foundedYear}, with its principal office at{" "}
              {BUSINESS.addressLine1}, {BUSINESS.addressCity},{" "}
              {BUSINESS.addressState} {BUSINESS.addressZip}. Jeffery T. Cordry
              is the firm&rsquo;s registered agent and the professional publicly
              associated with the business.
            </p>
            <p className="mt-4 max-w-[65ch] text-[15px] leading-relaxed text-paper/75">
              Over the years, the firm has provided tax preparation, tax
              planning, accounting support, and bookkeeping services to
              individuals and small businesses in the Atlanta area.
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-3xl bg-lime-400 p-8 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-5xl font-extrabold tracking-tight text-forest-950">
                {BUSINESS.foundedYear}
              </p>
              <p className="mt-2 text-sm font-semibold text-forest-900/80">
                Established as a Georgia corporation
              </p>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-forest-900/80">
              {BUSINESS.addressLine1}, {BUSINESS.addressCity},{" "}
              {BUSINESS.addressState} {BUSINESS.addressZip}. In-person,
              accessible professional service in the city.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading
            title="Understanding the circumstances behind the numbers"
            description="Our approach is centered around understanding each client's individual circumstances and providing practical, personalized support."
          />
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {APPROACH_POINTS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4 border-t border-cream-300 pt-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-200 text-heading">
                  <Icon size={18} strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight text-heading">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading
            title="Individuals and businesses, under one roof"
            description="Whether you are filing an annual return or managing ongoing accounting needs for a business, you get the same level of professional attention."
          />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/individuals" variant="outline" arrow>
              For individuals
            </Button>
            <Button href="/businesses" variant="outline" arrow>
              For businesses
            </Button>
          </div>
        </Container>
      </section>

      <CtaBand title="Let's discuss your situation" />
    </>
  );
}
