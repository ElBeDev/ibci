import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { BUSINESS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact International Business Communications, Inc. at 404-822-7947 or visit our office at 709 Courtenay Dr NE, Atlanta, GA 30306 to schedule a tax and accounting consultation.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact our office"
        title="Let's talk about your tax and accounting needs"
        crumb="Contact"
      />

      <section id="content" className="scroll-mt-20 py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="-mx-5 bg-ink px-5 py-10 text-white sm:mx-0 sm:p-10 lg:p-12">
            <h2 className="text-[28px] leading-[1.2] lg:text-[32px]">Schedule a Consultation</h2>
            <p className="mt-3 mb-9 text-[17px] leading-[1.55]">
              Fill out the form below and our office will follow up with you directly.
            </p>
            <ContactForm />
          </div>

          <div className="flex flex-col gap-9 text-[17px] leading-[1.55]">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="w-fit text-[32px] leading-tight underline-offset-8 hover:underline lg:text-[44px]"
            >
              {BUSINESS.phoneDisplay}
            </a>
            <div>
              <h2 className="font-medium">Appointments</h2>
              <p className="mt-1">
                By appointment. Call our office to schedule a time that works for you.
              </p>
            </div>
            <div>
              <h2 className="font-medium">Office</h2>
              <address className="mt-1 not-italic">
                {BUSINESS.legalName}
                <br />
                {BUSINESS.addressLine1}
                <br />
                {BUSINESS.addressCity}, {BUSINESS.addressState} {BUSINESS.addressZip}
              </address>
            </div>
            <iframe
              title="Office location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                BUSINESS.addressFull
              )}&output=embed`}
              className="min-h-80 w-full flex-1 border-0 grayscale"
              loading="lazy"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
