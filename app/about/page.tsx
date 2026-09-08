import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Eye, MapPin, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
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
    title: "Individual Circumstances",
    description:
      "Every client's financial situation is different. We take the time to understand the circumstances behind the numbers before recommending a path forward.",
  },
  {
    icon: Eye,
    title: "Practical Guidance",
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
    title: "Long-Term Perspective",
    description:
      "We aim to build relationships that continue year after year, as a consistent resource for individuals and businesses alike.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 py-20 sm:py-28">
        <Container>
          <p className="text-xs font-semibold tracking-[0.25em] text-gold-400 uppercase">
            About Us
          </p>
          <h1 className="mt-6 max-w-2xl font-serif text-4xl leading-tight text-ivory-50 sm:text-5xl">
            Professional Service Built on Experience
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            {BUSINESS.legalName} is an Atlanta-based professional services
            firm providing tax preparation, tax planning, and accounting
            support for individuals and businesses.
          </p>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-sm shadow-lifted lg:h-104">
            <Image
              src={IMAGES.about.src}
              alt={IMAGES.about.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Company Introduction" title="An Established Atlanta Firm" />
            <p className="mt-5 text-base leading-relaxed text-ink-500">
              {BUSINESS.legalName} was formed as a Georgia corporation in{" "}
              {BUSINESS.foundedYear}, with its principal office at{" "}
              {BUSINESS.addressLine1}, {BUSINESS.addressCity},{" "}
              {BUSINESS.addressState} {BUSINESS.addressZip}. Jeffery T. Cordry
              is the firm&rsquo;s registered agent and the professional
              publicly associated with the business.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-500">
              Over the years, the firm has provided tax preparation, tax
              planning, accounting support, and bookkeeping services to
              individuals and small businesses in the Atlanta area.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ivory-200/60 py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Our Approach"
            title="Understanding the Circumstances Behind the Numbers"
            align="center"
            description="Our approach is centered around understanding each client's individual circumstances and providing practical, personalized support."
          />
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-10 sm:grid-cols-2">
            {APPROACH_POINTS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-950/5 text-navy-900">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-medium text-navy-950">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Professional Service"
              title="Individuals & Businesses, Under One Roof"
            />
            <p className="mt-5 text-base leading-relaxed text-ink-500">
              Whether you are an individual filing an annual return or a
              small business owner managing ongoing accounting needs, our
              services are built to provide the same level of professional
              attention. We serve individuals with personal tax preparation,
              planning, and estate or trust-related matters, and we serve
              businesses with tax preparation, bookkeeping, and accounting
              support.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="Atlanta Community" title="Rooted in Atlanta, Georgia" />
            <p className="mt-5 flex items-start gap-2 text-base leading-relaxed text-ink-500">
              <MapPin size={20} className="mt-1 shrink-0 text-gold-600" />
              <span>
                Based at {BUSINESS.addressLine1}, {BUSINESS.addressCity},{" "}
                {BUSINESS.addressState} {BUSINESS.addressZip}, the firm has
                been part of the local business community since{" "}
                {BUSINESS.foundedYear}, providing accessible, in-person
                professional service to the Atlanta area.
              </span>
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-serif text-3xl text-ivory-50 sm:text-4xl">
            Let&rsquo;s Discuss Your Situation
          </h2>
          <Button href="/contact" variant="primary">
            Schedule a Consultation
          </Button>
        </Container>
      </section>
    </>
  );
}
