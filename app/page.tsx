import Image from "next/image";
import {
  BadgeCheck,
  Eye,
  Handshake,
  MessagesSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { TrustBar } from "@/components/TrustBar";
import { BUSINESS, INDIVIDUAL_HIGHLIGHTS, BUSINESS_HIGHLIGHTS, SERVICES } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";

const WHY_CHOOSE_US = [
  {
    icon: Users,
    title: "Personalized Service",
    description:
      "You work directly with a professional who takes the time to understand your specific situation.",
  },
  {
    icon: MessagesSquare,
    title: "Clear Communication",
    description:
      "Straightforward explanations of your tax and accounting matters, without unnecessary jargon.",
  },
  {
    icon: Eye,
    title: "Attention to Detail",
    description:
      "Careful, accurate work on every return and every set of books, every time.",
  },
  {
    icon: ShieldCheck,
    title: "Confidentiality",
    description:
      "Your financial information is handled with the discretion it deserves.",
  },
  {
    icon: Handshake,
    title: "Long-Term Relationships",
    description:
      "We aim to be a resource clients return to year after year, not a one-time transaction.",
  },
  {
    icon: BadgeCheck,
    title: "Individual & Business Support",
    description:
      "Whether you're an individual filer or a business owner, we provide the same level of care.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950">
        <Image
          src={IMAGES.heroHome.src}
          alt={IMAGES.heroHome.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-r from-navy-950 via-navy-950/95 to-navy-950/60" />
        <Container className="relative py-28 sm:py-36 lg:py-44">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold-400 uppercase">
            Tax &amp; Accounting Services &mdash; Atlanta, Georgia
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-tight text-ivory-50 sm:text-5xl lg:text-6xl">
            Professional Tax &amp; Accounting Services You Can Trust
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Personalized tax preparation, planning and accounting support for
            individuals and businesses in Atlanta and beyond.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/contact" variant="primary">
              Schedule a Consultation
            </Button>
            <Button href={`tel:${BUSINESS.phoneTel}`} variant="secondary">
              Call {BUSINESS.phoneDisplay}
            </Button>
          </div>
        </Container>
      </section>

      <TrustBar />

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What We Do"
            title="Financial Services Built Around Your Needs"
            description="From annual filings to ongoing accounting support, our services are designed around how individuals and businesses actually work."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Who We Serve"
            title="For Individuals and For Businesses"
            description="Whatever your situation, our approach starts with understanding your circumstances before recommending a path forward."
            tone="light"
          />
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-sm bg-navy-900/60 ring-1 ring-ivory-50/10">
              <div className="relative h-56 w-full">
                <Image
                  src={IMAGES.individuals.src}
                  alt={IMAGES.individuals.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 sm:p-10">
                <h3 className="font-serif text-2xl text-ivory-50">For Individuals</h3>
                <ul className="mt-6 flex flex-col gap-3">
                  {INDIVIDUAL_HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-ivory-200/85">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-sm bg-navy-900/60 ring-1 ring-ivory-50/10">
              <div className="relative h-56 w-full">
                <Image
                  src={IMAGES.businesses.src}
                  alt={IMAGES.businesses.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 sm:p-10">
                <h3 className="font-serif text-2xl text-ivory-50">For Businesses</h3>
                <ul className="mt-6 flex flex-col gap-3">
                  {BUSINESS_HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-ivory-200/85">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <Button href="/services" variant="secondary">
              Explore Our Services
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Professional Guidance. Personal Attention."
            align="center"
          />
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
            {WHY_CHOOSE_US.map(({ icon: Icon, title, description }) => (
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

      <section className="bg-ivory-200/60 py-24 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 h-80 overflow-hidden rounded-sm shadow-lifted lg:order-1 lg:h-104">
            <Image
              src={IMAGES.about.src}
              alt={IMAGES.about.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="About Us"
              title="Professional Support From People Who Understand Your Needs"
              description={`${BUSINESS.legalName} is an Atlanta-based professional services firm, established in Georgia in ${BUSINESS.foundedYear}. We provide tax preparation, tax planning, and accounting support for individuals and businesses.`}
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
              Every client&rsquo;s financial situation is different. Our
              approach centers on understanding the circumstances behind the
              numbers before recommending next steps.
            </p>
            <div className="mt-8">
              <Button href="/about" variant="ghost">
                Learn More About Us
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Local Presence"
              title="Proudly Serving Atlanta and Beyond"
              description={`Based in Atlanta, Georgia, ${BUSINESS.legalName} provides personalized tax and accounting support to individuals and businesses in the local community and surrounding areas.`}
            />
            <p className="mt-4 text-sm font-medium text-navy-900">
              {BUSINESS.addressLine1}, {BUSINESS.addressCity}, {BUSINESS.addressState}{" "}
              {BUSINESS.addressZip}
            </p>
          </div>
          <div className="h-80 overflow-hidden rounded-sm shadow-lifted lg:h-104">
            <iframe
              title="Office location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                BUSINESS.addressFull
              )}&output=embed`}
              className="h-full w-full grayscale-15"
              loading="lazy"
            />
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy-950 py-24 sm:py-28">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.atlantaSkyline.src}
            alt={IMAGES.atlantaSkyline.alt}
            fill
            sizes="100vw"
            className="object-cover opacity-25"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-navy-950 via-navy-950/90 to-navy-950/70" />
        <Container className="relative text-center">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's Talk About Your Tax & Accounting Needs"
            description="Have questions about your taxes, accounting, or planning needs? Contact our office to discuss how we can help."
            align="center"
            tone="light"
          />
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/contact" variant="primary">
              Schedule a Consultation
            </Button>
            <Button href={`tel:${BUSINESS.phoneTel}`} variant="secondary">
              Call {BUSINESS.phoneDisplay}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
