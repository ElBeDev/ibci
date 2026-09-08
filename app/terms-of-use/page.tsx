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
    <section className="pt-16 pb-24 sm:pt-24 sm:pb-32">
      <Container className="max-w-3xl">
        <p className="text-[13px] font-bold text-forest-700">Legal</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-forest-950 sm:text-5xl">
          Terms of Use
        </h1>
        <p className="mt-3 text-sm text-ink-500">Last updated: {LAST_UPDATED}</p>

        <div className="mt-10 flex flex-col gap-8 rounded-3xl border border-cream-300 bg-cream-50 p-7 text-[15px] leading-relaxed text-ink-700 sm:p-10">
          <p>
            These Terms of Use govern your access to and use of the website
            operated by {BUSINESS.legalName}. By using this website, you agree
            to these terms.
          </p>

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-forest-950">
              Informational purposes only
            </h2>
            <p className="mt-3">
              The content on this website is provided for general informational
              purposes and does not constitute tax, legal, or financial advice.
              No client relationship is formed through use of this website or
              submission of a contact form. A professional relationship begins
              only when you formally engage our services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-forest-950">
              No guarantees
            </h2>
            <p className="mt-3">
              While we strive to keep information on this website accurate and
              current, we make no warranties regarding the completeness or
              accuracy of the content, and we do not guarantee specific tax or
              financial outcomes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-forest-950">
              Intellectual property
            </h2>
            <p className="mt-3">
              The content, design, and branding of this website are the property
              of {BUSINESS.legalName} and may not be reproduced without
              permission.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-forest-950">
              Contact us
            </h2>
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
