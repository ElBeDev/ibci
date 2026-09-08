import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Small Business Tax Preparation Atlanta, GA",
  description:
    "Business tax preparation, tax planning, bookkeeping, and accounting support for small businesses, entrepreneurs, and independent professionals in Atlanta, Georgia.",
};

const SUPPORT_AREAS = [
  {
    title: "Business Tax Preparation",
    description:
      "Preparation of business tax returns and supporting schedules, handled with attention to your entity type and situation.",
  },
  {
    title: "Tax Planning",
    description:
      "Proactive discussions about upcoming decisions and their likely tax impact, so you can plan with more confidence.",
  },
  {
    title: "Bookkeeping",
    description:
      "Consistent, organized bookkeeping support to keep your financial records accurate throughout the year.",
  },
  {
    title: "Accounting Support",
    description:
      "Ongoing accounting assistance to help you understand where your business stands financially.",
  },
  {
    title: "Financial Organization",
    description:
      "Help bringing structure to recordkeeping that has fallen behind or was never fully organized.",
  },
  {
    title: "Year-Round Support",
    description:
      "A consistent point of contact for questions, not just a once-a-year filing relationship.",
  },
];

export default function BusinessesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950">
        <Image
          src={IMAGES.businesses.src}
          alt={IMAGES.businesses.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-950/95 to-navy-950/70" />
        <Container className="relative py-20 sm:py-28">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold-400 uppercase">
            For Businesses
          </p>
          <h1 className="mt-6 max-w-2xl font-serif text-4xl leading-tight text-ivory-50 sm:text-5xl">
            Small Business Tax & Accounting Support in Atlanta, GA
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Tax preparation, planning, bookkeeping, and accounting support
            for small business owners, entrepreneurs, and independent
            professionals in the Atlanta area.
          </p>
          <div className="mt-10">
            <Button href="/contact" variant="primary">
              Talk With Us About Your Business
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="How We Help"
            title="Organized Support for Growing Businesses"
            description="Whether you're filing for the first time or looking for a more consistent accounting relationship, we work with small businesses throughout Atlanta."
          />
          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {SUPPORT_AREAS.map((item) => (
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
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative h-72 overflow-hidden rounded-sm shadow-lifted lg:h-96">
            <Image
              src={IMAGES.smallBusiness.src}
              alt={IMAGES.smallBusiness.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Who We Work With"
              title="Small Business Owners & Independent Professionals"
              description="We work with sole proprietors, small business owners, entrepreneurs, and independent professionals who want a consistent, knowledgeable point of contact for their tax and accounting needs."
            />
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-20">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-serif text-3xl text-ivory-50 sm:text-4xl">
            Let&rsquo;s Talk About Your Business
          </h2>
          <Button href="/contact" variant="primary">
            Talk With Us About Your Business
          </Button>
        </Container>
      </section>
    </>
  );
}
