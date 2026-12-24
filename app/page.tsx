import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArrowLink } from "@/components/ArrowLink";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { SplitSection } from "@/components/SplitSection";
import { BUSINESS, SERVICES } from "@/lib/site-data";
import { IMAGES } from "@/lib/images";

const FACTS = [
  ["Established", String(BUSINESS.foundedYear)],
  ["Office", `${BUSINESS.addressLine1}, ${BUSINESS.addressCity}`],
  ["Works with", "Individuals, businesses, estates"],
];

const HOW_IT_WORKS = [
  ["Schedule a consultation", "Call the office or send a request online. We'll set a time that works for you."],
  ["We review your situation", "Bring your questions and documents. We listen first, then explain what applies to you."],
  ["You get a clear plan", "Whether it's a single return or ongoing support, you'll know exactly what happens next."],
];

const SITUATIONS = [
  ["Individuals", "I have W-2 income plus a side business and I'm not sure how it all fits together."],
  ["Self-employed", "I'm an independent contractor and quarterly taxes have gotten away from me."],
  ["Small business", "My books are behind and tax season is coming faster than I'd like."],
  ["Planning ahead", "I'm expecting a big income change next year and want to plan for it now."],
  ["Estates and trusts", "I've been named executor for a family member and I don't know what needs to be filed."],
  ["Second opinion", "I filed with software for years and I'd like a professional to look things over."],
  ["New business", "I just formed an LLC and I want to start off organized from day one."],
  ["Complex filing", "Multiple income sources, investments, and a rental. I need someone who gets it."],
];

const AUDIENCES = [
  {
    title: "For individuals",
    text: "Personal tax preparation with a professional you can actually talk to.",
    href: "/individuals",
    image: IMAGES.heroHome,
  },
  {
    title: "For businesses",
    text: "Year-round support for small business owners, not a once-a-year filing.",
    href: "/businesses",
    image: IMAGES.smallBusiness,
  },
  {
    title: "Estates and trusts",
    text: "Discreet help with the tax side of administering an estate or trust.",
    href: "/services#estate-trust-tax-support",
    image: IMAGES.trustSigning,
  },
  {
    title: "Planning ahead",
    text: "Talk through a decision and its likely tax impact before you make it.",
    href: "/services#tax-planning",
    image: IMAGES.about,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[78dvh] flex-col justify-end overflow-hidden bg-ink pt-32 pb-14 text-white lg:min-h-[max(620px,calc(100dvh-120px))] lg:pb-20">
        <Image
          src={IMAGES.atlantaDusk.src}
          alt={IMAGES.atlantaDusk.alt}
          fill
          preload
          sizes="100vw"
          className="hero-photo -z-20 object-cover object-[60%_60%] lg:object-[50%_45%]"
        />
        <div className="absolute inset-0 -z-10 bg-ink/45" />
        <div className="absolute inset-0 -z-10 bg-linear-to-tr from-ink via-ink/55 to-transparent" />
        <Container className="hero-copy">
          <h1 className="text-[9vw] leading-[1.06] sm:max-w-[17ch] sm:text-6xl sm:leading-[1.03] xl:text-[76px]">
            {BUSINESS.legalName}
          </h1>
          <p className="mt-6 max-w-[42rem] text-lg leading-[1.6]">
            Personalized tax preparation, planning, and accounting support for
            individuals and businesses in Atlanta, from an established local firm.
          </p>
          <div className="mt-8">
            <Button href="/contact">Schedule a Consultation</Button>
          </div>
        </Container>
      </section>

      <section className="bg-sage py-7">
        <Container className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-xl leading-snug lg:text-2xl">
            Serving Atlanta since {BUSINESS.foundedYear}, by phone and in person
          </p>
          <Button href={`tel:${BUSINESS.phoneTel}`} variant="dark">
            {`Call ${BUSINESS.phoneDisplay}`}
          </Button>
        </Container>
      </section>

      <SplitSection title="Professional support from someone who knows your situation.">
        <p>
          {BUSINESS.legalName} was established in Atlanta in {BUSINESS.foundedYear}.
          We provide tax preparation, tax planning, bookkeeping, and accounting
          support to individuals and small businesses.
        </p>
        <p>
          Every client&rsquo;s finances are different, so we start with the
          circumstances behind the numbers.
        </p>
        <p>
          <Link href="/about" className="font-normal underline underline-offset-4">
            About the firm
          </Link>
        </p>
        <div className="relative aspect-3/2 overflow-hidden">
          <Image
            src={IMAGES.teamMeeting.src}
            alt={IMAGES.teamMeeting.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </SplitSection>

      <section className="pb-4 lg:pb-0">
        <Container>
          <div className="grid grid-cols-1 bg-ink text-white lg:min-h-[640px] lg:grid-cols-[45fr_55fr]">
            <div className="flex flex-col p-6 sm:p-9 lg:p-12">
              <h2 className="border-b border-white/40 pb-7 text-[28px] leading-[1.2] lg:text-[36px]">
                An established Atlanta firm
              </h2>
              <p className="mt-7 max-w-[34rem] text-[17px] leading-[1.6]">
                Formed as a Georgia corporation in {BUSINESS.foundedYear} and
                based in the city ever since. You work with a real person who
                takes the time to understand your finances.
              </p>
              <dl className="mt-14 text-[17px] lg:mt-auto">
                {FACTS.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex justify-between gap-6 border-b border-white/40 py-3.5"
                  >
                    <dt>{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative order-first aspect-video lg:order-none lg:aspect-auto">
              <Image
                src={IMAGES.darkCurves.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <SplitSection title="Financial services built around your needs.">
        <p>
          Some clients need one return filed correctly. Others want their books
          kept, their year planned, and someone to call when a question comes up.
          We handle both, and most things in between.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8">
          {SERVICES.map((service) => (
            <ArrowLink key={service.slug} href={`/services#${service.slug}`}>
              {service.name}
            </ArrowLink>
          ))}
        </div>
      </SplitSection>

      <SplitSection
        tone="ink"
        title="It starts with a conversation about your situation."
        aside={
          <ol className="mt-10 max-w-md space-y-7 lg:mt-14">
            {HOW_IT_WORKS.map(([title, text]) => (
              <li key={title} className="border-t border-white/40 pt-5">
                <h3 className="text-xl">{title}</h3>
                <p className="mt-1.5 text-[17px] leading-[1.55] text-white/75">{text}</p>
              </li>
            ))}
          </ol>
        }
      >
        <p>
          Tell us a little about what you need and our office will follow up with
          you directly. Prefer to talk now? Call{" "}
          <a href={`tel:${BUSINESS.phoneTel}`} className="font-normal underline underline-offset-4">
            {BUSINESS.phoneDisplay}
          </a>
          .
        </p>
        <ContactForm />
      </SplitSection>

      <SplitSection
        title="Situations we help with every season"
        below={
          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-y-14">
            {SITUATIONS.map(([tag, text]) => (
              <li key={tag} className="border-t border-ink pt-5">
                <h3 className="text-[15px] font-medium">{tag}</h3>
                <p className="mt-3 text-xl leading-[1.4]">{text}</p>
              </li>
            ))}
          </ul>
        }
      >
        <p>
          If any of these sound familiar, a short conversation is usually the
          fastest way to understand what your situation actually needs.
        </p>
      </SplitSection>

      <SplitSection
        tone="mist"
        title="Who we work with"
        below={
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
            {AUDIENCES.map((audience) => (
              <Link key={audience.href} href={audience.href} className="group flex flex-col bg-white">
                <div className="relative aspect-8/5 overflow-hidden">
                  <Image
                    src={audience.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 lg:min-h-56">
                  <h3 className="text-[21px] leading-[1.4]">{audience.title}</h3>
                  <p className="mt-2 text-[17px] leading-[1.5] text-body">{audience.text}</p>
                  <ArrowRight
                    aria-hidden
                    size={22}
                    strokeWidth={1.5}
                    className="mt-8 transition-transform duration-300 group-hover:translate-x-1 lg:mt-auto"
                  />
                </div>
              </Link>
            ))}
          </div>
        }
      >
        <p>
          We don&rsquo;t publish a price list, because no two situations are
          alike. Every engagement starts with a conversation about what you
          actually need.
        </p>
      </SplitSection>

      <CtaBand />
    </>
  );
}
