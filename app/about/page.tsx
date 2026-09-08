import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Eye, MapPin, ShieldCheck, Users } from "lucide-react";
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
      <section className="pt-16 pb-20 sm:pt-24 sm:pb-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="About us"
              size="lg"
              title="Professional service built on experience"
              description={`${BUSINESS.legalName} is an Atlanta-based professional services firm providing tax preparation, tax planning, and accounting support for individuals and businesses.`}
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="lime" size="lg">
                Schedule a Consultation
              </Button>
              <Button href="/services" variant="outline" size="lg" arrow>
                Explore services
              </Button>
            </div>
          </div>
          <div className="relative aspect-4/5 overflow-hidden rounded-4xl sm:aspect-5/4">
            <Image
              src={IMAGES.about.src}
              alt={IMAGES.about.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl bg-forest-900 p-8 text-cream-50 sm:p-10 lg:col-span-7">
            <p className="text-[13px] font-bold text-lime-400">Company introduction</p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              An established Atlanta firm
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-cream-50/75">
              {BUSINESS.legalName} was formed as a Georgia corporation in{" "}
              {BUSINESS.foundedYear}, with its principal office at{" "}
              {BUSINESS.addressLine1}, {BUSINESS.addressCity},{" "}
              {BUSINESS.addressState} {BUSINESS.addressZip}. Jeffery T. Cordry
              is the firm&rsquo;s registered agent and the professional publicly
              associated with the business.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-cream-50/75">
              Over the years, the firm has provided tax preparation, tax
              planning, accounting support, and bookkeeping services to
              individuals and small businesses in the Atlanta area.
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-3xl bg-lime-400 p-8 sm:p-10 lg:col-span-5">
            <p className="text-[13px] font-bold text-forest-950">Atlanta community</p>
            <div>
              <p className="mt-8 text-5xl font-extrabold tracking-tight text-forest-950">
                {BUSINESS.foundedYear}
              </p>
              <p className="mt-2 text-sm font-semibold text-forest-900/80">
                Established as a Georgia corporation
              </p>
            </div>
            <p className="mt-8 flex items-start gap-2 text-sm leading-relaxed text-forest-900/80">
              <MapPin size={16} className="mt-0.5 shrink-0 text-forest-950" strokeWidth={2.5} />
              <span>
                {BUSINESS.addressLine1}, {BUSINESS.addressCity},{" "}
                {BUSINESS.addressState} {BUSINESS.addressZip}. In-person,
                accessible professional service in the city.
              </span>
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading
            eyebrow="Our approach"
            title="Understanding the circumstances behind the numbers"
            description="Our approach is centered around understanding each client's individual circumstances and providing practical, personalized support."
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {APPROACH_POINTS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-3xl border border-cream-300 bg-cream-50 p-7"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-200 text-forest-900">
                  <Icon size={18} strokeWidth={2} />
                </span>
                <h3 className="mt-5 text-lg font-extrabold tracking-tight text-forest-950">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container>
          <div className="rounded-3xl border border-cream-300 bg-cream-50 p-8 sm:p-12">
            <SectionHeading
              eyebrow="Professional service"
              title="Individuals & businesses, under one roof"
              description="Whether you are an individual filing an annual return or a small business owner managing ongoing accounting needs, our services are built to provide the same level of professional attention. We serve individuals with personal tax preparation, planning, and estate or trust-related matters, and we serve businesses with tax preparation, bookkeeping, and accounting support."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/individuals" variant="dark" arrow>
                For individuals
              </Button>
              <Button href="/businesses" variant="outline" arrow>
                For businesses
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title="Let's discuss your situation" />
    </>
  );
}
