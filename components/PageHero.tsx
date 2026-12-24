import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Container } from "./Container";

/** Inner-page hero: teal block, light headline, jump link, breadcrumb strip. */
export function PageHero({
  kicker,
  title,
  crumb,
}: {
  kicker: string;
  title: string;
  crumb: string;
}) {
  return (
    <>
      <section className="bg-teal pt-40 pb-12 text-white lg:pt-60 lg:pb-16">
        <Container className="flex items-end justify-between gap-8">
          <div className="hero-copy">
            <p className="text-[17px] text-white/75">{kicker}</p>
            <h1 className="mt-3 max-w-[22ch] text-[38px] leading-[1.08] text-balance sm:text-5xl lg:text-[56px]">
              {title}
            </h1>
          </div>
          <a
            href="#content"
            aria-label="Skip to page content"
            className="hidden size-12 shrink-0 items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-ink sm:flex"
          >
            <ArrowDown size={18} strokeWidth={1.5} />
          </a>
        </Container>
      </section>
      <nav aria-label="Breadcrumb" className="bg-ink py-3 text-sm text-white">
        <Container>
          <ol className="flex gap-2.5">
            <li>
              <Link href="/" className="text-white/70 hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden className="text-white/50">
              /
            </li>
            <li aria-current="page" className="font-normal">
              {crumb}
            </li>
          </ol>
        </Container>
      </nav>
    </>
  );
}
