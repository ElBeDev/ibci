import { BUSINESS, SITE_URL } from "@/lib/site-data";

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: BUSINESS.legalName,
    legalName: BUSINESS.legalName,
    url: SITE_URL,
    telephone: BUSINESS.phoneTel,
    foundingDate: String(BUSINESS.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.addressLine1,
      addressLocality: BUSINESS.addressCity,
      addressRegion: BUSINESS.addressState,
      postalCode: BUSINESS.addressZip,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "City",
      name: "Atlanta, Georgia",
    },
    priceRange: "$$",
    knowsAbout: [
      "Individual Tax Preparation",
      "Business Tax Preparation",
      "Tax Planning",
      "Accounting",
      "Bookkeeping",
      "Estate and Trust Tax Support",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
