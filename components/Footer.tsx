import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { BUSINESS, FOOTER_LEGAL_LINKS, SERVICES } from "@/lib/site-data";

const COMPANY_LINKS = [
  { href: "/about", label: "About" },
  { href: "/individuals", label: "For Individuals" },
  { href: "/businesses", label: "For Businesses" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-cream-100 pb-24 xl:pb-0">
      <Container>
        <div className="grid grid-cols-1 gap-12 border-t border-cream-300 py-16 md:grid-cols-12 lg:py-20">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-500">
              Tax preparation, tax planning, and accounting support for
              individuals and businesses in Atlanta, Georgia. Established 1998.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[13px] font-bold text-forest-950">Services</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-ink-500 transition-colors hover:text-forest-950"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[13px] font-bold text-forest-950">Company</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-500 transition-colors hover:text-forest-950"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[13px] font-bold text-forest-950">Office</p>
            <address className="mt-4 text-sm leading-relaxed text-ink-500 not-italic">
              {BUSINESS.addressLine1}
              <br />
              {BUSINESS.addressCity}, {BUSINESS.addressState} {BUSINESS.addressZip}
            </address>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="mt-3 inline-block text-sm font-semibold text-forest-950"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-cream-300 py-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.legalName} All rights
            reserved.
          </p>
          <div className="flex gap-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-forest-950">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
