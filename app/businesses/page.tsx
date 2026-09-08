import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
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
      <section className="pt-16 pb-20 sm:pt-24 sm:pb-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="For businesses"
              size="lg"
              title="Small business tax & accounting support in Atlanta, GA"
              description="Tax preparation, planning, bookkeeping, and accounting support for small business owners, entrepreneurs, and independent professionals in the Atlanta area."
            />
            <div className="mt-8">
              <Button href="/contact" variant="lime" size="lg">
                Talk With Us About Your Business
              </Button>
            </div>
          </div>
          <div className="relative aspect-4/5 overflow-hidden rounded-4xl sm:aspect-5/4">
            <Image
              src={IMAGES.smallBusiness.src}
              alt={IMAGES.smallBusiness.alt}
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
            title="Organized support for growing businesses"
            description="Whether you're filing for the first time or looking for a more consistent accounting relationship, we work with small businesses throughout Atlanta."
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SUPPORT_AREAS.map((item) => (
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
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-forest-900 p-8 text-cream-50 sm:p-12 lg:grid-cols-2">
            <div className="relative aspect-5/4 overflow-hidden rounded-2xl">
              <Image
                src={IMAGES.businesses.src}
                alt={IMAGES.businesses.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[13px] font-bold text-lime-400">Who we work with</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Small business owners & independent professionals
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-cream-50/75">
                We work with sole proprietors, small business owners,
                entrepreneurs, and independent professionals who want a
                consistent, knowledgeable point of contact for their tax and
                accounting needs.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Let's talk about your business"
        primaryLabel="Talk With Us About Your Business"
      />
    </>
  );
}
