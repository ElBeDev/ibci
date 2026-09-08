import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { BUSINESS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact International Business Communications, Inc. at 404-822-7947 or visit our office at 709 Courtenay Dr NE, Atlanta, GA 30306 to schedule a tax and accounting consultation.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-16 pb-12 sm:pt-24 sm:pb-16">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            size="lg"
            title="Let's talk about your tax & accounting needs"
            description="Have questions about your taxes, accounting, or planning needs? Contact our office to discuss how we can help."
          />
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-3xl bg-forest-900 p-7 text-cream-50 sm:p-8">
              <p className="text-[13px] font-bold text-lime-400">Office information</p>
              <p className="mt-5 text-lg font-extrabold tracking-tight">
                {BUSINESS.legalName}
              </p>
              <div className="mt-6 flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-lime-400" />
                  <p className="text-sm leading-relaxed text-cream-50/80">
                    {BUSINESS.addressLine1}
                    <br />
                    {BUSINESS.addressCity}, {BUSINESS.addressState}{" "}
                    {BUSINESS.addressZip}
                  </p>
                </div>
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="flex items-center gap-3 text-sm font-semibold"
                >
                  <Phone size={18} className="shrink-0 text-lime-400" />
                  {BUSINESS.phoneDisplay}
                </a>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0 text-lime-400" />
                  <p className="text-sm leading-relaxed text-cream-50/80">
                    By appointment. Call our office to schedule a time that
                    works for you.
                  </p>
                </div>
              </div>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-lime-400 px-6 py-3.5 text-sm font-semibold text-forest-950 sm:hidden"
              >
                <Phone size={16} strokeWidth={2.25} />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>

            <div className="h-72 overflow-hidden rounded-3xl border border-cream-300 lg:flex-1">
              <iframe
                title="Office location map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  BUSINESS.addressFull
                )}&output=embed`}
                className="h-full w-full grayscale-20"
                loading="lazy"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-cream-300 bg-cream-50 p-7 sm:p-9 lg:col-span-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-forest-950">
              Request a consultation
            </h2>
            <p className="mt-2 text-sm text-ink-500">
              Fill out the form below and our office will follow up with you
              directly.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
