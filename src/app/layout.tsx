import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { Header } from "@/components/layout/Header";
import { OfferTicker } from "@/components/layout/OfferTicker";
import { getBrandsMenu } from "@/lib/brands";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/shared/Loader";
import { NewsletterPopup } from "@/components/shared/NewsletterPopup";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { Analytics } from "@/components/shared/Analytics";
import { CookieConsent } from "@/components/shared/CookieConsent";
import { SITE } from "@/lib/data/site";
import { env } from "@/lib/env";

/* Two fonts, nothing more: Instrument Serif for headlines, Geist for text. */
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: SITE.title,
    template: "%s | Anjan Prasad",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  keywords: [
    "Anjan Prasad",
    "business consultant",
    "business advisor",
    "business mentor",
    "business coach",
    "growth consultant",
    "GTM strategist",
    "fractional CMO",
    "startup mentor India",
    "Noboru World",
    "Lushful",
    "Filing Buddy",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: SITE.twitterHandle,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${env.siteUrl}/#person`,
  name: "Anjan Prasad",
  url: env.siteUrl,
  image: `${env.siteUrl}/images/portrait-anjan.jpg`,
  jobTitle: "Business Consultant, Business Advisor and Business Mentor",
  description: SITE.description,
  email: SITE.email,
  nationality: { "@type": "Country", name: "India" },
  worksFor: { "@type": "Organization", name: "Noboru World", url: "https://noboruworld.com" },
  founder: [
    { "@type": "Organization", name: "Noboru World", url: "https://noboruworld.com" },
    { "@type": "Organization", name: "Lushful" },
    { "@type": "Organization", name: "Filing Buddy" },
  ],
  alumniOf: ["IIFT", "IMT Ghaziabad", "BML Munjal University"],
  knowsAbout: [
    "Business Strategy",
    "Go-to-Market Strategy",
    "Marketing and Sales",
    "Finance and Unit Economics",
    "Operations",
    "Startup Mentorship",
  ],
  sameAs: [SITE.linkedin, SITE.instagram, SITE.youtube, SITE.substack, SITE.twitter],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const brandsMenu = await getBrandsMenu();
  return (
    <html lang="en" className={`${geist.variable} ${instrumentSerif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSONLD) }} />
        <QueryProvider>
          <SiteChrome>
            <Loader />
            <OfferTicker />
            <Header brands={brandsMenu} />
          </SiteChrome>
          {children}
          <SiteChrome>
            <Footer />
            <NewsletterPopup />
          </SiteChrome>
        </QueryProvider>
        <SpeedInsights />
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  );
}
