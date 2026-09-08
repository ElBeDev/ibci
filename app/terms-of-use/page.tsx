import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { BUSINESS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for the ${BUSINESS.legalName} website.`,
  robots: { index: false, follow: true },
};

const LAST_UPDATED = "September 2026";

export default function TermsOfUsePage() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.25em] text-gold-600 uppercase">
          Legal
        </p>
        <h1 className="mt-4 font-serif text-4xl text-navy-950">Terms of Use</h1>
        <p className="mt-3 text-sm text-ink-500">Last updated: {LAST_UPDATED}</p>

        <div className="mt-10 flex flex-col gap-8 text-sm leading-relaxed text-ink-700">
          <p>
            These Terms of Use govern your access to and use of the website
            operated by {BUSINESS.legalName}. By using this website, you
            agree to these terms.
          </p>

          <div>
            <h2 className="font-serif text-xl text-navy-950">
              Informational Purposes Only
            </h2>
            <p className="mt-3">
              The content on this website is provided for general
              informational purposes and does not constitute tax, legal, or
              financial advice. No client relationship is formed through use
              of this website or submission of a contact form. A
              professional relationship begins only when you formally
              engage our services.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-navy-950">No Guarantees</h2>
            <p className="mt-3">
              While we strive to keep information on this website accurate
              and current, we make no warranties regarding the completeness
              or accuracy of the content, and we do not guarantee specific
              tax or financial outcomes.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-navy-950">Intellectual Property</h2>
            <p className="mt-3">
              The content, design, and branding of this website are the
              property of {BUSINESS.legalName} and may not be reproduced
              without permission.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-navy-950">Contact Us</h2>
            <p className="mt-3">
              Questions about these Terms of Use can be directed to{" "}
              {BUSINESS.addressFull} or {BUSINESS.phoneDisplay}.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
