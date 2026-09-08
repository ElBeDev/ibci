import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Container } from "./Container";
import { BUSINESS, FOOTER_LEGAL_LINKS, NAV_LINKS } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-navy-950 pb-28 text-ivory-200 lg:pb-0">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-2">
          <p className="font-serif text-xl text-ivory-50">{BUSINESS.legalName}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory-200/70">
            Professional tax preparation, tax planning, and accounting support
            for individuals and businesses in Atlanta, Georgia.
          </p>
          <div className="mt-6 flex items-start gap-2 text-sm text-ivory-200/80">
            <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" />
            <span>
              {BUSINESS.addressLine1}
              <br />
              {BUSINESS.addressCity}, {BUSINESS.addressState} {BUSINESS.addressZip}
            </span>
          </div>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="mt-3 flex items-center gap-2 text-sm text-ivory-200/80 hover:text-ivory-50"
          >
            <Phone size={16} className="text-gold-400" />
            {BUSINESS.phoneDisplay}
          </a>
        </div>

        <div>
          <p className="text-xs font-medium tracking-widest text-gold-400 uppercase">
            Navigation
          </p>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ivory-200/80 hover:text-ivory-50">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium tracking-widest text-gold-400 uppercase">
            Legal
          </p>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ivory-200/80 hover:text-ivory-50">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-ivory-50/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ivory-200/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.legalName}. All rights
            reserved.
          </p>
          <p>Established in Georgia, {BUSINESS.foundedYear}.</p>
        </Container>
      </div>
    </footer>
  );
}
