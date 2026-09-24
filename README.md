# International Business Communications, Inc. - Website

Marketing website for International Business Communications, Inc., an Atlanta-based tax preparation, tax planning, and accounting firm. Built with Next.js (App Router), TypeScript, and Tailwind CSS v4.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- `/` - Home
- `/about` - About
- `/services` - Full services overview
- `/individuals` - Individual tax services (local SEO landing page)
- `/businesses` - Business tax & accounting services (local SEO landing page)
- `/contact` - Contact form, office info, and map
- `/privacy-policy`, `/terms-of-use` - Legal pages

Shared content (business info, nav, services list) lives in `lib/site-data.ts`. Image sources live in `lib/images.ts`.

## Before launch - action items

1. **Domain**: production domain is `https://www.businesscommglobal.com` (apex `businesscommglobal.com` redirects to `www` in Vercel). It is the fallback in `lib/site-data.ts`; override with `NEXT_PUBLIC_SITE_URL` only if the domain changes.
2. **Contact form email delivery**: the form at `/contact` posts to `app/api/contact/route.ts`, which currently only logs submissions to the server console. Wire it up to an email provider (e.g. Resend, SendGrid, Amazon SES) before launch so inquiries actually reach the office.
3. **Photography**: images are free-to-use stock photos from Unsplash (see credits in `lib/images.ts`). Replace with real photos of the office, Atlanta, and/or the team when available for a more authentic feel.
4. **Legal pages**: the Privacy Policy and Terms of Use are standard professional-services boilerplate. Have them reviewed by an attorney before publishing, especially given the sensitivity of tax/financial client data.
5. **Google Business Profile & local SEO**: keep NAP (Name, Address, Phone) consistent across this site, Google Business Profile, and any directory listings. The site already includes `AccountingService` JSON-LD structured data (`components/LocalBusinessJsonLd.tsx`).

## Deployment

This is a standard Next.js app - deploys cleanly to Vercel (`vercel deploy`) or any Node.js host that supports Next.js.
