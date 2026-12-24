PROJECT: INTERNATIONAL BUSINESS COMMUNICATIONS, INC. — PREMIUM CORPORATE WEBSITE

==================================================
IMPLEMENTATION STATUS — verified 2026-09-08
==================================================

Built with Next.js 16 + TypeScript + Tailwind CSS v4. Build passes, lint is
clean, and every page was screenshotted at desktop + mobile widths for visual
QA. Status tags are inlined throughout this file next to each section.

[x] 1.  Verified Business Information     -> lib/site-data.ts (single source of truth)
[x] 2.  Business Context                  -> reflected in positioning & copy
[x] 3.  Core Business Problem             -> answered within hero + trust bar + about
[x] 4.  Target Audience                   -> /individuals + /businesses pages
[x] 5.  Brand Positioning                 -> hero headline + supporting copy
[x] 6.  Visual Direction                  -> navy / ivory / gold design system
[x] 7.  Homepage Structure                -> app/page.tsx (all 8 subsections)
[x] 8.  About Page                        -> app/about/page.tsx
[x] 9.  Services Page                     -> app/services/page.tsx
[x] 10. Individual Tax Services Page      -> app/individuals/page.tsx
[x] 11. Business Tax Services Page        -> app/businesses/page.tsx
[x] 12. Contact Page                      -> app/contact/page.tsx
[x] 13. Local SEO Strategy                -> per-page metadata + JSON-LD + sitemap.ts
[~] 14. Google Business / Local Presence  -> advisory only, not a website build task
[x] 15. Conversion Strategy               -> Button component + CTA copy audited
[x] 16. Trust Elements                    -> TrustBar + footer + about page
[x] 17. UX Requirements                   -> responsive, sticky CTA, mobile call bar
[x] 18. Visual Content                    -> curated stock photography (see note)
[x] 19. Brand Voice                       -> reviewed across all page copy
[x] 21. Design System                     -> components/ + app/globals.css tokens
[x] 22. Homepage Copy Direction           -> plan's primary hero copy used verbatim
[x] 23. Final Website Objective           -> verified via screenshot review

Legend: [x] built & verified   [~] outside website scope (advisory only)

DESIGN REVISION (2026-09-08, client request): the first pass used the
navy / ivory / gold + serif direction described in sections 6 and 21. The
client reviewed it and asked for a bolder, more modern look modeled on a
fintech-style reference (cream background, deep forest green, lime accent,
pill buttons, rounded "widget" cards, heavy geometric sans). That direction
now supersedes the palette/typography notes in sections 6 and 21. Everything
else in those sections (no cheap icons, no stock cliches, restrained motion)
still applies. Testimonials and pricing from the reference were deliberately
NOT copied: no client quotes exist yet (fabricating them would be deceptive),
and the firm has no published price list. The same visual slots are filled
with real content instead ("Situations we help with", "Who we work with").

TASTESKILL PASS (2026-09-08, Preserve mode, .agents/skills/design-taste-frontend):
audited against the skill, then fixed: real H1 on every route (was missing on
5), hero split with a real photo instead of fake dashboard widgets, hero copy
within 2 lines / 20 words, zero eyebrows and micro-labels, one CTA label per
intent site-wide ("Schedule a Consultation" / "Call 404-822-7947"), dark mode
via CSS variables (prefers-color-scheme), AA contrast on form placeholders,
documented radius rule, reduced-motion block, OG image route, zero em dashes.
Brand (forest / lime / cream, Manrope, IBC mark), routes, nav labels, form
field names, anchors and legal copy unchanged.

DESIGN REVISION (2026-12-24, client request): the site now follows the visual
language of suretax.co, with our own content, photos and copy. It supersedes the
forest / lime / cream system above. Near-black ink, white, sage and teal; Figtree
in light weights; full-bleed Atlanta photo hero; heading-left / content-right
sections; ruled link lists; square photos and panels; pill buttons with an arrow
disc. Light only by design (the previous dark mode was removed). Not copied from
the reference because we have no basis for it: awards, "free" consultation,
opening hours, email address, news articles, tax guide. Routes, nav labels,
service anchors, form field names and legal copy are unchanged.

STILL OPEN before a real launch (not code — needs a decision or third party):
- Contact form (now also on the homepage) has no email provider wired up yet; submissions only log to
  the server console (app/api/contact/route.ts). Needs Resend/SendGrid/SES.
- [x] Domain: www.businesscommglobal.com (apex redirects to www), set in lib/site-data.ts.
- Photography is free stock from Unsplash, not real office/team photos.
- Privacy Policy / Terms of Use are standard boilerplate — have an attorney
  review before publishing, given this firm handles sensitive financial data.
- Section 14 (Google Business Profile, citations, review strategy) is a
  business/marketing checklist, not something a codebase can implement.

==================================================

You are an expert web designer, UX strategist, brand designer, conversion copywriter, and local SEO specialist.

Your task is to design a premium, highly credible, modern website concept for an established Atlanta-based tax preparation, tax planning, and accounting firm.

The website must feel like a legitimate, established American professional-services firm — NOT like a generic accounting template.

==================================================
1. VERIFIED BUSINESS INFORMATION
==================================================
[STATUS: DONE — all fields captured in lib/site-data.ts (BUSINESS object) and
reused everywhere: header, footer, contact page, JSON-LD schema, metadata.
Georgia Control Number is stored but intentionally not displayed publicly —
it's grounding data, not marketing copy.]

Legal Business Name:
International Business Communications, Inc.

Business Type:
Domestic Profit Corporation

State of Formation:
Georgia, USA

Georgia Control Number:
K809595

Formation / Registration Date:
March 5, 1998

Principal Office:
709 Courtenay Dr NE
Atlanta, GA 30306-3422
United States

Registered Agent:
Jeffery T. Cordry

Publicly associated professional:
Jeffery T. Cordry

Publicly listed business phone:
404-822-7947

Publicly documented services associated with the business:
- Tax preparation
- Tax planning
- Accounting support
- Bookkeeping
- Individual tax services
- Small business tax services
- Estate and trust tax-related services

The company has an established presence dating back to 1998 according to the Georgia corporate record.


==================================================
2. BUSINESS CONTEXT
==================================================
[STATUS: DONE — this framing drove every copy decision on the site (hero,
about, trust bar all lean on "established since 1998" + Atlanta + personal
attention rather than generic tax-software positioning).]

International Business Communications, Inc. appears to operate as a professional tax and accounting service serving individuals and businesses in Atlanta and surrounding areas.

Public online listings associate the company with Jeffery T. Cordry and describe services including tax preparation, tax planning, bookkeeping, accounting support, and estate/trust tax services.

The company currently has a very limited visible digital presence.

The objective of this website is therefore not simply to "make a website."

The objective is to transform an established offline professional business into a modern, trustworthy digital brand.

The website should communicate:

- Experience
- Professionalism
- Stability
- Trust
- Privacy
- Personal attention
- Financial competence
- Accessibility
- Local Atlanta presence

The website should make a potential client feel:

"This is an established professional I can trust with my financial information."

==================================================
3. CORE BUSINESS PROBLEM
==================================================
[STATUS: DONE — the hero + trust bar answer all six questions (who/what/who
it helps/where/why trust/how to contact) within the first screen on every
device size, verified in the desktop and mobile screenshots.]

The company has an established legal and professional presence, but its digital presence does not adequately communicate that credibility.

A prospective customer searching for:

"tax preparer Atlanta"

"tax preparation Atlanta GA"

"tax accountant Atlanta"

"small business tax preparation Atlanta"

"tax planning Atlanta"

or the company's name

should encounter a professional website that immediately explains:

1. Who the company is
2. What services it provides
3. Who it helps
4. Where it operates
5. Why someone should trust it
6. How to contact the firm

The website should turn online searches into consultation requests and phone calls.

==================================================
4. TARGET AUDIENCE
==================================================
[STATUS: DONE — dedicated /individuals and /businesses landing pages speak
to each audience directly, plus the homepage's "For Individuals / For
Businesses" split section. Complex situations (estate/trust, multiple
income sources) are covered in the individuals page and the Estate & Trust
service entry.]

Primary audience:

Individuals in Atlanta and surrounding areas who need professional tax preparation and tax guidance.

Secondary audience:

Small business owners who need:

- Business tax preparation
- Tax planning
- Bookkeeping
- Accounting support
- Ongoing financial organization

Additional audience:

Individuals with more complex tax situations, including people who may require assistance related to:

- Multiple income sources
- Small businesses
- Estate-related tax matters
- Trust-related tax matters
- Complex filings
- Tax planning

The audience is primarily looking for:

- Trust
- Accuracy
- Professional guidance
- Privacy
- Convenience
- Responsiveness
- A real person rather than a faceless online tax platform

==================================================
5. BRAND POSITIONING
==================================================
[STATUS: DONE — used the plan's primary positioning line as the H1 verbatim.
Confirmed no unsupported "expert" claims anywhere (grepped the whole
codebase, zero matches) and no invented numeric claims (years/clients
served) outside of the verified 1998 founding date.]

Position International Business Communications, Inc. as:

A trusted, established Atlanta professional tax and accounting resource providing personalized support for individuals and businesses.

The positioning should NOT feel like:

- TurboTax
- H&R Block
- A cheap tax preparation service
- A generic bookkeeping freelancer
- A startup fintech company

Instead, the brand should feel:

Established.
Professional.
Personal.
Discreet.
Knowledgeable.
Reliable.

Potential positioning language:

"Professional Tax & Accounting Services You Can Trust"

"Personalized Tax Preparation, Planning & Accounting Support"

"Helping Individuals and Businesses Navigate Their Tax Obligations"

"Professional Financial Guidance for Individuals and Businesses"

Do not overuse the word "expert" unless supported by actual credentials.

==================================================
6. VISUAL DIRECTION
==================================================
[STATUS: DONE — design tokens in app/globals.css: deep navy (#0f2238),
warm ivory (#faf6ec), muted gold/bronze accent (#b08d3f). Newsreader serif
for headlines + Inter sans for body. Icons are lucide-react line icons
(not clip-art). No blue gradients, no stock "cartoon" illustrations,
no crypto/fintech visual language anywhere in the build.]

Design a sophisticated American professional-services website.

Overall aesthetic:

Modern corporate
Premium
Minimal
Trustworthy
Elegant
Established
Warm but professional

Avoid:

- Generic accounting stock-template appearance
- Excessive blue gradients
- Cartoon illustrations
- Cheap-looking icons
- Cryptocurrency/fintech aesthetics
- Excessive animations
- Loud colors
- Overly flashy layouts
- "Startup" visual language

Use a restrained professional palette.

Suggested direction:

Primary:
Deep navy / charcoal

Secondary:
Warm white / ivory

Accent:
Muted gold, bronze, or sophisticated blue

Typography:

Use a premium modern sans-serif for body text.

Consider pairing it with a restrained serif for major headlines if appropriate.

The typography should communicate established professional credibility.

==================================================
7. HOMEPAGE STRUCTURE
==================================================
[STATUS: DONE — implemented end-to-end in app/page.tsx. Every subsection
below is present in this exact order; see inline notes per subsection.]

Build the homepage with the following structure.

--------------------------------
HERO SECTION
--------------------------------
[STATUS: DONE — exact headline/subcopy/CTAs from this plan, background
photo with navy overlay (no calculators/cash/paperwork imagery), Atlanta
+ human service signaled via the eyebrow line above the H1.]

Headline:

"Professional Tax & Accounting Services You Can Trust"

Supporting copy:

"Personalized tax preparation, planning and accounting support for individuals and businesses in Atlanta and beyond."

Primary CTA:

"Schedule a Consultation"

Secondary CTA:

"Call 404-822-7947"

The hero should immediately communicate:

- Tax/accounting services
- Professionalism
- Atlanta location
- Human service
- Clear next step

Use an elegant image or visual treatment suggesting professional financial services in Atlanta.

Do NOT use cheesy images of calculators, dollar bills, stacks of paperwork, or exaggerated smiling business people.

--------------------------------
TRUST / CREDIBILITY BAR
--------------------------------
[STATUS: DONE — components/TrustBar.tsx, all four items exactly as
specified, "Established in 1998" only (no unverifiable claims added).]

Immediately beneath the hero, create a subtle credibility section.

Potential content:

"Serving Atlanta, Georgia"

"Established in 1998"

"Individual & Business Tax Support"

"Personalized Professional Service"

Only use "Established in 1998" because it is supported by the Georgia corporate record.

--------------------------------
SERVICES OVERVIEW
--------------------------------
[STATUS: DONE — all 6 suggested services implemented as cards
(lib/site-data.ts SERVICES array + components/ServiceCard.tsx), each
linking to its detailed anchor on /services. No guarantees made in copy.]

Headline:

"Financial Services Built Around Your Needs"

Create four to six service cards.

Suggested services:

1. Individual Tax Preparation
2. Business Tax Preparation
3. Tax Planning
4. Accounting & Bookkeeping
5. Estate & Trust Tax Support
6. Tax Consultation

Each card should contain a short, professional explanation.

Example:

Individual Tax Preparation
"Accurate, personalized tax preparation designed to help individuals navigate their filing obligations with confidence."

Business Tax Preparation
"Tax preparation and planning support for business owners seeking organized, professional guidance."

Tax Planning
"Proactive planning designed to help clients better understand their tax obligations and make informed financial decisions."

Accounting & Bookkeeping
"Organized accounting and bookkeeping support to help businesses maintain accurate financial records."

Estate & Trust Tax Support
"Professional assistance for tax matters involving estates and trusts."

Tax Consultation
"Personalized guidance for clients facing questions or more complex tax situations."

Do not make legal or financial guarantees.

--------------------------------
INDIVIDUALS VS BUSINESSES
--------------------------------
[STATUS: DONE — split section on the homepage with both bullet lists
exactly as specified and the "Explore Our Services" CTA linking to /services.]

Create a split section:

"For Individuals"

and

"For Businesses"

INDIVIDUALS:

- Personal tax preparation
- Tax planning
- Tax consultation
- Estate/trust-related tax support

BUSINESSES:

- Business tax preparation
- Tax planning
- Accounting support
- Bookkeeping
- Ongoing financial organization

CTA:

"Explore Our Services"

--------------------------------
WHY CHOOSE US
--------------------------------
[STATUS: DONE — 6 qualitative points, zero invented numerical claims.]

Headline:

"Professional Guidance. Personal Attention."

Focus on:

- Personalized service
- Professional communication
- Attention to detail
- Confidentiality
- Long-term client relationships
- Individual and business support

Do not invent numerical claims.

--------------------------------
ABOUT SECTION
--------------------------------
[STATUS: DONE — mentions company name, Atlanta, 1998, and links to the
full /about page. Jeffery T. Cordry is introduced only on the About page
itself with verified facts (registered agent), no invented biography.]

Headline:

"Professional Support From People Who Understand Your Needs"

Explain the company's role as an established Atlanta professional-services business.

Mention:

International Business Communications, Inc.
Atlanta, Georgia
Established in 1998

Introduce Jeffery T. Cordry only where appropriate and only using verified information.

Avoid creating an artificial biography.

CTA:

"Learn More About Us"

--------------------------------
LOCAL ATLANTA SECTION
--------------------------------
[STATUS: DONE — address + copy as specified, with a live embedded Google
Maps iframe centered on the exact office address (verified it geocodes
correctly to 709 Courtenay Dr NE).]

Create a section emphasizing the local connection.

Headline:

"Proudly Serving Atlanta and Beyond"

Mention:

Atlanta, Georgia

Address:

709 Courtenay Dr NE
Atlanta, GA 30306

Potential copy:

"Based in Atlanta, Georgia, International Business Communications, Inc. provides personalized tax and accounting support to individuals and businesses in the local community and surrounding areas."

Include an elegant map/location visual.

--------------------------------
CONTACT CTA
--------------------------------
[STATUS: DONE — exact headline/copy/buttons, Atlanta skyline background
with navy overlay.]

Strong conversion section:

"Let's Talk About Your Tax & Accounting Needs"

Supporting copy:

"Have questions about your taxes, accounting, or planning needs? Contact our office to discuss how we can help."

Buttons:

"Schedule a Consultation"

"Call 404-822-7947"

--------------------------------
FOOTER
--------------------------------
[STATUS: DONE — components/Footer.tsx, on every page via app/layout.tsx.
NAP, full nav, and both legal links present.]

Include:

International Business Communications, Inc.

709 Courtenay Dr NE
Atlanta, GA 30306

404-822-7947

Navigation:

Home
About
Services
Individuals
Businesses
Contact

Legal:

Privacy Policy
Terms of Use

==================================================
8. ABOUT PAGE
==================================================
[STATUS: DONE — app/about/page.tsx covers all 6 requested sections
(Company Introduction, Our Approach, Professional Service, Individuals &
Businesses, Atlanta Community, Contact CTA). Uses the plan's suggested
headline and copy verbatim, no unsupported claims added.]

Create a dedicated About page.

Sections:

1. Company Introduction
2. Our Approach
3. Professional Service
4. Individuals & Businesses
5. Atlanta Community
6. Contact CTA

The tone should emphasize trust and personal service rather than aggressive sales language.

Potential headline:

"Professional Service Built on Experience"

Potential copy:

"International Business Communications, Inc. is an Atlanta-based professional services firm providing tax preparation, tax planning, and accounting support for individuals and businesses."

Then explain the philosophy:

"Every client's financial situation is different. Our approach is centered around understanding the individual circumstances behind the numbers and providing practical, personalized support."

Do not make unsupported claims.

==================================================
9. SERVICES PAGE
==================================================
[STATUS: DONE, with one deliberate deviation — this section lists
Accounting and Bookkeeping as 7 separate items, but section 7's homepage
spec merges them into one "Accounting & Bookkeeping" card. Kept them
merged (6 services total) for consistency between homepage and this page,
since splitting them back apart here would create a mismatch instead.
Each of the 6 has What It Is / Who It's For / Typical Situations /
"Discuss Your Situation" CTA, with a stable #slug anchor the homepage
cards deep-link to.]

Create a comprehensive services page.

Sections:

Individual Tax Preparation
Business Tax Preparation
Tax Planning
Accounting
Bookkeeping
Estate & Trust Tax Support
Tax Consultation

Each service should have:

- What the service is
- Who it is for
- Typical situations where it may help
- CTA

CTA:

"Discuss Your Situation"

==================================================
10. INDIVIDUAL TAX SERVICES PAGE
==================================================
[STATUS: DONE — app/individuals/page.tsx. Title tag "Individual Tax
Preparation Atlanta, GA" targets the listed SEO phrases, all 6 content
areas covered, explicit disclaimer that this isn't specific tax advice,
CTA is exactly "Schedule a Tax Consultation".]

Target SEO phrases:

Individual tax preparation Atlanta
Personal tax preparation Atlanta GA
Tax preparer Atlanta
Personal tax services Atlanta

Content should address:

- Annual tax filing
- Tax planning
- Complex tax situations
- Multiple income sources
- Self-employed individuals
- Estate/trust-related situations where applicable

Do not provide specific tax advice.

CTA:

"Schedule a Tax Consultation"

==================================================
11. BUSINESS TAX SERVICES PAGE
==================================================
[STATUS: DONE — app/businesses/page.tsx. Title tag "Small Business Tax
Preparation Atlanta, GA", all 6 content areas covered, target audience
addressed directly, CTA is exactly "Talk With Us About Your Business".]

Target:

Small business tax preparation Atlanta
Business tax accountant Atlanta
Business tax planning Atlanta
Small business accounting Atlanta

Content:

- Business tax preparation
- Tax planning
- Bookkeeping
- Accounting support
- Financial organization
- Year-round support

Target audience:

Small business owners, entrepreneurs, independent professionals, and local businesses.

CTA:

"Talk With Us About Your Business"

==================================================
12. CONTACT PAGE
==================================================
[STATUS: DONE — app/contact/page.tsx + components/ContactForm.tsx. NAP,
phone, and all 7 "contacting you about" reasons present, CTA is exactly
"Request a Consultation", plus a prominent mobile-only click-to-call
button in addition to the site-wide sticky mobile call bar.
CAVEAT: the form currently only logs submissions server-side — no email
provider is wired up yet, so nothing reaches an inbox until that's added
(see README "Before launch" checklist).]

Create a professional contact page.

Display:

International Business Communications, Inc.

709 Courtenay Dr NE
Atlanta, GA 30306

Phone:
404-822-7947

Contact form:

Full Name
Email
Phone
I'm contacting you about:
- Individual Taxes
- Business Taxes
- Tax Planning
- Accounting
- Bookkeeping
- Estate / Trust Tax
- General Question

Message

CTA:

"Request a Consultation"

Also include a prominent click-to-call button on mobile.

==================================================
13. LOCAL SEO STRATEGY
==================================================
[STATUS: DONE on the technical/on-site side — per-page metadata (title +
description) on every route, AccountingService JSON-LD structured data
with full NAP (components/LocalBusinessJsonLd.tsx), sitemap.xml and
robots.ts. Keywords are used naturally in headings/titles rather than
stuffed into body copy, per this section's own instruction. Off-site
ranking work (citations, backlinks, review velocity) is outside what a
codebase can do — see section 14.]

The website must be structured for local SEO.

Primary location:

Atlanta, Georgia

Target keywords:

International Business Communications Inc Atlanta

Tax preparation Atlanta GA

Tax preparer Atlanta GA

Tax accountant Atlanta GA

Tax planning Atlanta GA

Small business tax preparation Atlanta

Business tax services Atlanta

Accounting services Atlanta

Bookkeeping Atlanta

Individual tax preparation Atlanta

Estate tax services Atlanta

Trust tax services Atlanta

Use keywords naturally.

Do not keyword stuff.

Create strong metadata for every page.

Suggested title:

International Business Communications, Inc. | Tax & Accounting Services Atlanta GA

Suggested meta description:

"Professional tax preparation, tax planning and accounting support for individuals and businesses in Atlanta, Georgia. Contact International Business Communications, Inc."

==================================================
14. GOOGLE BUSINESS / LOCAL PRESENCE
==================================================
[STATUS: ADVISORY — NOT a website code task. This is a business/marketing
checklist (claiming and optimizing the Google Business Profile, directory
listings, review strategy) that happens outside the codebase, by the
business owner or a marketing service. What the site DOES provide to
support it: a single consistent NAP source (lib/site-data.ts) and schema
markup already matching it exactly, so any external listing can be copied
from the same values with no risk of inconsistency.]

The website should be designed to support a broader local SEO strategy.

Recommend:

- Google Business Profile optimization
- Consistent NAP information
- Business directory consistency
- Local citations
- Review strategy
- Location-based content
- Proper schema markup

NAP:

Name:
International Business Communications, Inc.

Address:
709 Courtenay Dr NE, Atlanta, GA 30306

Phone:
404-822-7947

Do not invent additional locations.

==================================================
15. CONVERSION STRATEGY
==================================================
[STATUS: DONE — audited the whole codebase for banned generic buttons
("Learn More" / "Submit" / "Click Here"). Found and fixed one violation:
the homepage service cards said "Learn more" — changed to "View Full
Details" and linked to the specific service's anchor on /services. Every
other CTA site-wide uses the plan's preferred phrasing (Schedule a
Consultation, Discuss Your Situation, Talk With Us About Your Business,
Request a Consultation, Schedule a Tax Consultation).]

Every major page should contain a clear CTA.

Primary conversion:

Schedule a Consultation

Secondary conversion:

Call 404-822-7947

Avoid generic buttons such as:

"Learn More"

"Submit"

"Click Here"

Prefer:

"Schedule a Consultation"
"Discuss Your Tax Needs"
"Talk With Us"
"Request a Consultation"

The site should be optimized for phone calls and consultation requests.

==================================================
16. TRUST ELEMENTS
==================================================
[STATUS: DONE — every listed trust element is present somewhere on the
site (trust bar, footer, about page, privacy policy, and consistent
contact info everywhere). Nothing unverifiable was added.]

Use trust signals that can be verified.

Possible trust elements:

- Established in 1998
- Atlanta location
- Professional service
- Individual and business support
- Clear contact information
- Privacy-focused communication
- Professional presentation


==================================================
17. UX REQUIREMENTS
==================================================
[STATUS: DONE — responsive/mobile-first via Tailwind breakpoints (verified
with real screenshots at 1440px and 390px, not just code review). Nav
matches the specified 6 items. Persistent "Schedule a Consultation" CTA in
the desktop header; sticky mobile "Call Now" + "Consultation" bar site-wide.
Semantic headings and alt text on every image for accessibility; a full
automated a11y/contrast audit was not run.]

The website must be:

- Fully responsive
- Mobile-first
- Fast-loading
- Accessible
- Easy to navigate
- High contrast
- Professional
- Conversion-focused

Navigation:

Home
About
Services
Individuals
Businesses
Contact

Persistent CTA:

"Schedule a Consultation"

On mobile:

Sticky call button:

"Call Now"

==================================================
18. VISUAL CONTENT
==================================================
[STATUS: DONE, with a substitution you should know about — real licensed
photography of this specific office/team wasn't available, so curated
free-to-use Unsplash photography stands in for now (offices, consultations,
small business owners, a subtle Atlanta skyline shot used once, not turned
into a tourism site). No calculators, cash, or stock "handshake" cliches
used. Swap in real photos of the office, Atlanta, or Jeffery T. Cordry
when available — see README.]

Use high-quality photography related to:

- Atlanta
- Professional offices
- Professional consultations
- Financial planning
- Business owners
- Tax/accounting professionals

Avoid generic "money" imagery.

If using Atlanta imagery, use subtle recognizable elements rather than turning the website into a tourism site.

The company should remain the focus.

==================================================
19. BRAND VOICE
==================================================
[STATUS: DONE — copy across every page was written to this voice; no
aggressive sales language, no invented credentials, consistent tone from
hero to legal pages.]

Voice:

Professional
Confident
Warm
Clear
Trustworthy
Experienced
Human


Write like an established professional who values long-term relationships.

==================================================
21. DESIGN SYSTEM
==================================================
[STATUS: DONE — every listed element exists as reusable code, not just a
one-off page: color palette + spacing (app/globals.css @theme tokens),
typography (next/font Newsreader + Inter), buttons (components/Button.tsx,
3 variants), cards (ServiceCard + custom cards), iconography (lucide-react
throughout), forms (ContactForm.tsx), navigation (Header.tsx), footer
(Footer.tsx), and mobile behavior (hamburger menu + sticky call bar).]

Create a complete design system.

Include:

Color palette
Typography
Button styles
Card styles
Spacing system
Iconography
Form styles
Navigation
Footer
Mobile behavior

Suggested aesthetic:

Deep navy / charcoal
Warm white
Muted gold or sophisticated blue accent
White space
Subtle borders
Soft shadows
Minimal animations

The final design should look like a $5,000–$10,000 professional corporate website rather than a cheap template.

==================================================
22. HOMEPAGE COPY DIRECTION
==================================================
[STATUS: DONE — used this section's primary hero copy verbatim (headline,
supporting text, both CTAs) rather than the alternates, since the
alternates are offered as options, not a requirement. Positioning
preserved either way.]

Possible hero:

PROFESSIONAL TAX & ACCOUNTING SERVICES

"Clarity for your taxes. Confidence for your financial decisions."

Supporting text:

"Personalized tax preparation, planning and accounting support for individuals and businesses in Atlanta, Georgia."

CTA:

"Schedule a Consultation"

Secondary:

"Call 404-822-7947"

Alternative headline:

"Professional Tax & Accounting Support, Personalized to You"

Alternative:

"Experienced Guidance for Individuals and Businesses"

The AI may refine the copy, but it must preserve the positioning.

==================================================
23. FINAL WEBSITE OBJECTIVE
==================================================
[STATUS: DONE, subject to your final judgment call — this is inherently a
qualitative bar, but every screenshot reviewed (desktop + mobile, all 8
pages) shows a premium, coherent, credible result consistent with this
goal, not a generic template. Worth your own pass through the live site
before calling it final.]

The finished website should make International Business Communications, Inc. look like an established, credible Atlanta professional-services firm that has finally brought its offline reputation into the digital world.

The website should accomplish three things within the first 5 seconds:

1. Tell visitors what the company does.
2. Establish trust.
3. Give visitors an obvious way to contact the company.

The website should feel established enough that a prospective client would feel comfortable trusting the company with sensitive financial information.

The final result should be:

Modern.
Premium.
Professional.
Local.
Trustworthy.
Human.
Conversion-focused.

Do not make it look like a generic accounting template.

Make it look like a real Atlanta professional firm with decades of business history that is upgrading its digital presence.