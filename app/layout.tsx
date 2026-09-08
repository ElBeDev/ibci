import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { SITE_URL } from "@/lib/site-data";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "International Business Communications, Inc. | Tax & Accounting Services Atlanta GA",
    template: "%s | International Business Communications, Inc.",
  },
  description:
    "Professional tax preparation, tax planning and accounting support for individuals and businesses in Atlanta, Georgia. Contact International Business Communications, Inc.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "International Business Communications, Inc.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream-100 text-ink-900">
        <LocalBusinessJsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
