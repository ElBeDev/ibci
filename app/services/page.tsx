import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ArrowLink";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SERVICES } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Tax & Accounting Services in Atlanta, GA",
  description:
    "Individual tax preparation, business tax preparation, tax planning, accounting, bookkeeping, and estate & trust tax support in Atlanta, Georgia.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Financial services built around your needs"
        crumb="Services"
      />

      <section id="content" className="scroll-mt-20 py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <div className="relative aspect-3/2 overflow-hidden">
                <Image
                  src={IMAGES.about.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 100vw"
                  className="object-cover grayscale"
                />
              </div>
              <nav aria-label="Services on this page" className="mt-4">
                {SERVICES.map((service) => (
                  <ArrowLink key={service.slug} href={`#${service.slug}`}>
                    {service.name}
                  </ArrowLink>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <p className="max-w-[60ch] text-[17px] leading-[1.55] lg:text-[19px]">
              Tax and accounting services for individuals and businesses in
              Atlanta, handled with the same professional care from year to year.
            </p>
            {SERVICES.map((service) => (
              <article key={service.slug} id={service.slug} className="scroll-mt-20 pt-14 lg:pt-20">
                <h2 className="text-[28px] leading-[1.2] lg:text-[36px]">{service.name}</h2>
                <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.55] lg:text-[19px]">
                  {service.whatItIs}
                </p>
                <div className="mt-8 grid grid-cols-1 gap-8 text-[17px] leading-[1.55] sm:grid-cols-2">
                  <div className="border-t border-ink pt-5">
                    <h3 className="font-medium">Who it&rsquo;s for</h3>
                    <p className="mt-2 text-body">{service.whoItsFor}</p>
                  </div>
                  <div className="border-t border-ink pt-5">
                    <h3 className="font-medium">Typical situations</h3>
                    <ul className="mt-2 space-y-1.5 text-body">
                      {service.typicalSituations.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="mt-8 inline-block text-[17px] font-normal underline underline-offset-4"
                >
                  Schedule a Consultation
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Not sure which service you need?" />
    </>
  );
}
