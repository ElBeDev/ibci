export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.businesscommglobal.com";

export const BUSINESS = {
  legalName: "International Business Communications, Inc.",
  shortName: "International Business Communications",
  addressLine1: "709 Courtenay Dr NE",
  addressCity: "Atlanta",
  addressState: "GA",
  addressZip: "30306",
  addressFull: "709 Courtenay Dr NE, Atlanta, GA 30306",
  phoneDisplay: "404-822-7947",
  phoneTel: "+14048227947",
  registeredAgent: "Jeffery T. Cordry",
  foundedYear: 1998,
  georgiaControlNumber: "K809595",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/individuals", label: "Individuals" },
  { href: "/businesses", label: "Businesses" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-use", label: "Terms of Use" },
] as const;

export type ServiceSlug =
  | "individual-tax-preparation"
  | "business-tax-preparation"
  | "tax-planning"
  | "accounting-bookkeeping"
  | "estate-trust-tax-support"
  | "tax-consultation";

export interface Service {
  slug: ServiceSlug;
  name: string;
  shortDescription: string;
  whatItIs: string;
  whoItsFor: string;
  typicalSituations: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "individual-tax-preparation",
    name: "Individual Tax Preparation",
    shortDescription:
      "Accurate, personalized tax preparation designed to help individuals navigate their filing obligations with confidence.",
    whatItIs:
      "Preparation of individual federal and state income tax returns, handled with attention to detail and a clear explanation of what is being filed and why.",
    whoItsFor:
      "Individuals and families in the Atlanta area who want their annual tax return prepared by a professional they can talk to directly.",
    typicalSituations: [
      "Annual W-2 and standard filing",
      "Multiple income sources or side income",
      "Self-employed or freelance income",
      "Life changes affecting filing status",
    ],
  },
  {
    slug: "business-tax-preparation",
    name: "Business Tax Preparation",
    shortDescription:
      "Tax preparation and planning support for business owners seeking organized, professional guidance.",
    whatItIs:
      "Preparation of business tax returns and supporting schedules for small businesses, with year-round availability for questions rather than a once-a-year interaction.",
    whoItsFor:
      "Small business owners, independent professionals, and entrepreneurs in and around Atlanta.",
    typicalSituations: [
      "First-time business filers",
      "Sole proprietors and small entities",
      "Businesses transitioning from a general preparer",
      "Owners who want a consistent point of contact",
    ],
  },
  {
    slug: "tax-planning",
    name: "Tax Planning",
    shortDescription:
      "Proactive planning designed to help clients better understand their tax obligations and make informed financial decisions.",
    whatItIs:
      "Forward-looking discussion of a client's tax picture, so that decisions during the year are made with an understanding of their likely tax impact.",
    whoItsFor:
      "Individuals and business owners who prefer to plan ahead rather than address tax questions only at filing time.",
    typicalSituations: [
      "Anticipating a significant income change",
      "Planning around a business decision",
      "Coordinating multiple income sources",
      "Preparing for a more complex filing season",
    ],
  },
  {
    slug: "accounting-bookkeeping",
    name: "Accounting & Bookkeeping",
    shortDescription:
      "Organized accounting and bookkeeping support to help businesses maintain accurate financial records.",
    whatItIs:
      "Ongoing bookkeeping and accounting support to keep financial records organized, current, and ready for tax time.",
    whoItsFor:
      "Small businesses that need consistent, reliable recordkeeping support without hiring an in-house accountant.",
    typicalSituations: [
      "Recordkeeping that has fallen behind",
      "Preparing books ahead of tax season",
      "Ongoing monthly or quarterly support",
      "Organizing financial records for the first time",
    ],
  },
  {
    slug: "estate-trust-tax-support",
    name: "Estate & Trust Tax Support",
    shortDescription:
      "Professional assistance for tax matters involving estates and trusts.",
    whatItIs:
      "Support with the tax-related aspects of administering an estate or trust, handled with the discretion these matters require.",
    whoItsFor:
      "Individuals serving as executors, trustees, or beneficiaries who need help understanding the associated tax obligations.",
    typicalSituations: [
      "Administering a family member's estate",
      "Ongoing trust-related tax matters",
      "Understanding filing obligations after a loss",
      "Coordinating with an attorney on related matters",
    ],
  },
  {
    slug: "tax-consultation",
    name: "Tax Consultation",
    shortDescription:
      "Personalized guidance for clients facing questions or more complex tax situations.",
    whatItIs:
      "A direct conversation about a specific tax question or situation, providing clarity before you decide on next steps.",
    whoItsFor:
      "Anyone with a tax question who wants to speak with a professional rather than search for an answer online.",
    typicalSituations: [
      "A new or unfamiliar tax situation",
      "A second opinion on a filing approach",
      "Questions before a major financial decision",
      "General guidance on next steps",
    ],
  },
];

export const INDIVIDUAL_HIGHLIGHTS = [
  "Personal tax preparation",
  "Tax planning",
  "Tax consultation",
  "Estate & trust-related tax support",
];

export const BUSINESS_HIGHLIGHTS = [
  "Business tax preparation",
  "Tax planning",
  "Accounting support",
  "Bookkeeping",
  "Ongoing financial organization",
];

export const CONTACT_REASONS = [
  "Individual Taxes",
  "Business Taxes",
  "Tax Planning",
  "Accounting",
  "Bookkeeping",
  "Estate / Trust Tax",
  "General Question",
] as const;
