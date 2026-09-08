import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { BUSINESS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${BUSINESS.legalName}.`,
  robots: { index: false, follow: true },
};

const LAST_UPDATED = "September 2026";

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-16 pb-24 sm:pt-24 sm:pb-32">
      <Container className="max-w-3xl">
        <p className="text-[13px] font-bold text-forest-700">Legal</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-forest-950 sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-500">Last updated: {LAST_UPDATED}</p>

        <div className="mt-10 flex flex-col gap-8 rounded-3xl border border-cream-300 bg-cream-50 p-7 text-[15px] leading-relaxed text-ink-700 sm:p-10">
          <p>
            {BUSINESS.legalName} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
            &ldquo;our&rdquo;) respects your privacy and is committed to
            protecting the personal and financial information you share with
            us. This Privacy Policy explains how we collect, use, and safeguard
            information in connection with our website and our tax preparation,
            tax planning, and accounting services.
          </p>

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-forest-950">
              Information we collect
            </h2>
            <p className="mt-3">
              When you contact us through our website, request a consultation,
              or engage us for services, we may collect information such as
              your name, email address, phone number, and the details you
              provide about your tax or accounting needs. If you engage us as a
              client, we may also collect additional financial and tax-related
              information necessary to provide our services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-forest-950">
              How we use information
            </h2>
            <p className="mt-3">
              Information collected through our website is used to respond to
              your inquiries, schedule consultations, and provide the services
              you request. We do not sell your personal information to third
              parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-forest-950">
              Confidentiality
            </h2>
            <p className="mt-3">
              Financial and tax information shared with our firm is treated as
              confidential and is used solely for the purpose of providing the
              services you have requested, except as required by law.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-forest-950">
              Contact us
            </h2>
            <p className="mt-3">
              If you have questions about this Privacy Policy, please contact
              us at {BUSINESS.addressFull} or by phone at{" "}
              {BUSINESS.phoneDisplay}.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
