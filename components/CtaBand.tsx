import { Container } from "./Container";
import { Button } from "./Button";
import { BUSINESS } from "@/lib/site-data";

export function CtaBand({
  title = "Let's talk about your tax and accounting needs",
  description = "Have questions about your taxes, accounting, or planning? Contact our office to discuss how we can help.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <div className="rounded-4xl bg-linear-to-b from-forest-800 to-forest-950 px-6 py-20 text-center sm:py-24">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-paper sm:text-5xl sm:leading-[1.05]">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-paper/70 sm:text-base">
            {description}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="primary" size="lg">
              Schedule a Consultation
            </Button>
            <Button href={`tel:${BUSINESS.phoneTel}`} variant="outline-light" size="lg">
              Call {BUSINESS.phoneDisplay}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
