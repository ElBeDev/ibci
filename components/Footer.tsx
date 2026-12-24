import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Container } from "./Container";
import { BUSINESS, FOOTER_LEGAL_LINKS, SERVICES } from "@/lib/site-data";

const COMPANY_LINKS = [
  { href: "/about", label: "About" },
  { href: "/individuals", label: "For Individuals" },
  { href: "/businesses", label: "For Businesses" },
  { href: "/contact", label: "Contact" },
];

const SERVICE_LINKS = SERVICES.map((s) => ({ href: `/services#${s.slug}`, label: s.name }));

function LinkColumn({ label, links }: { label: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-col gap-3 text-[17px]">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="underline-offset-4 hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t-[18px] border-sage bg-ink pb-24 text-white lg:pb-0">
      <Container className="pt-16 lg:pt-20">
        <div className="flex flex-col justify-between gap-14 lg:flex-row">
          <div>
            <h2 className="text-[28px] leading-[1.2] lg:text-[36px]">We&rsquo;re here to help</h2>
            <p className="mt-3 text-[17px]">In-person appointments in Atlanta</p>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="mt-6 flex w-fit items-center gap-3.5 text-[17px] underline-offset-4 hover:underline"
            >
              <Phone aria-hidden size={18} strokeWidth={1.5} />
              {BUSINESS.phoneDisplay}
            </a>
            <address className="mt-4 flex items-start gap-3.5 text-[17px] not-italic">
              <MapPin aria-hidden size={18} strokeWidth={1.5} className="mt-1" />
              <span>
                {BUSINESS.addressLine1}
                <br />
                {BUSINESS.addressCity}, {BUSINESS.addressState} {BUSINESS.addressZip}
              </span>
            </address>
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-20">
            <LinkColumn label="Company" links={COMPANY_LINKS} />
            <LinkColumn label="Services" links={SERVICE_LINKS} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/40 py-7 text-sm sm:flex-row sm:justify-between lg:mt-28">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.legalName} All rights reserved.
          </p>
          <div className="flex gap-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="underline-offset-4 hover:underline">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
