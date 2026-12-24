import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { BUSINESS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for the ${BUSINESS.legalName} website.`,
  robots: { index: false, follow: true },
};

const LAST_UPDATED = "September 2026";

export default function TermsOfUsePage() {
  return (
    <>
      <PageHero kicker="Legal" title="Terms of Use" crumb="Terms of Use" />
      <section id="content" className="scroll-mt-20 py-16 lg:py-24">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <p className="text-[17px] text-muted">Last updated: {LAST_UPDATED}</p>
          <div className="flex flex-col gap-9 text-[17px] leading-[1.6]">
          <p>
            These Terms of Use govern your access to and use of the website
            operated by {BUSINESS.legalName}. By using this website, you agree
            to these terms.
          </p>

          <div>
            <h2 className="text-2xl">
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
            <h2 className="text-2xl">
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
            <h2 className="text-2xl">
              Intellectual property
            </h2>
            <p className="mt-3">
              The content, design, and branding of this website are the property
              of {BUSINESS.legalName} and may not be reproduced without
              permission.
            </p>
          </div>

          <div>
            <h2 className="text-2xl">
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
    </>
  );
}
