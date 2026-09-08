import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { BUSINESS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact International Business Communications, Inc. at 404-822-7947 or visit our office at 709 Courtenay Dr NE, Atlanta, GA 30306 to schedule a tax and accounting consultation.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950 py-20 sm:py-28">
        <Container>
          <p className="text-xs font-semibold tracking-[0.25em] text-gold-400 uppercase">
            Contact
          </p>
          <h1 className="mt-6 max-w-2xl font-serif text-4xl leading-tight text-ivory-50 sm:text-5xl">
            Let&rsquo;s Talk About Your Tax &amp; Accounting Needs
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            Have questions about your taxes, accounting, or planning needs?
            Contact our office to discuss how we can help.
          </p>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="font-serif text-2xl text-navy-950">Office Information</h2>
            <div className="mt-8 flex flex-col gap-6">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-gold-600" />
                <div>
                  <p className="font-medium text-navy-900">{BUSINESS.legalName}</p>
                  <p className="text-sm text-ink-500">
                    {BUSINESS.addressLine1}
                    <br />
                    {BUSINESS.addressCity}, {BUSINESS.addressState}{" "}
                    {BUSINESS.addressZip}
                  </p>
                </div>
              </div>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="flex items-start gap-3 text-navy-900"
              >
                <Phone size={20} className="mt-0.5 shrink-0 text-gold-600" />
                <span className="text-sm font-medium">{BUSINESS.phoneDisplay}</span>
              </a>
              <div className="flex items-start gap-3">
                <Clock size={20} className="mt-0.5 shrink-0 text-gold-600" />
                <p className="text-sm text-ink-500">
                  By appointment. Call our office to schedule a time that
                  works for you.
                </p>
              </div>
            </div>

            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="mt-10 flex w-full items-center justify-center gap-2 rounded-sm bg-navy-950 px-6 py-4 text-sm font-medium tracking-wide text-ivory-50 uppercase transition-colors hover:bg-navy-800 sm:hidden"
            >
              <Phone size={16} />
              Call {BUSINESS.phoneDisplay}
            </a>

            <div className="mt-10 h-64 overflow-hidden rounded-sm shadow-soft">
              <iframe
                title="Office location map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  BUSINESS.addressFull
                )}&output=embed`}
                className="h-full w-full grayscale-15"
                loading="lazy"
              />
            </div>
          </div>

          <div className="rounded-sm border border-navy-900/10 bg-ivory-50 p-8 shadow-soft sm:p-10">
            <h2 className="font-serif text-2xl text-navy-950">Request a Consultation</h2>
            <p className="mt-2 text-sm text-ink-500">
              Fill out the form below and our office will follow up with you
              directly.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
