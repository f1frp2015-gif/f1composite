import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/layout/Navbar";
import SearchPalette from "@/components/search/SearchPalette";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/consent/CookieConsent";
import AcquisitionTracker from "@/components/analytics/AcquisitionTracker";
import ContactClickTracker from "@/components/contact/ContactClickTracker";
import MobileContactBar from "@/components/contact/MobileContactBar";
import JsonLd from "@/components/seo/JsonLd";
import { consentBootstrapScript } from "@/lib/consent";
import { indexableRobots, organizationSchema } from "@/lib/seo";
import "./globals.css";

// Self-hosted DM Sans (variable, wght 400-800) — next/font/google fetched
// from fonts.googleapis.com at BUILD time, which made every build depend on
// that host being reachable; one blocked SNI = failed deploy. Same v17 files
// Google serves, now vendored in app/fonts/.
const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "400 800",
  style: "normal",
  display: "swap",
  variable: "--font-dm-sans",
});

// DM Mono (v16, latin, 400 and 500) for small uppercase labels and code.
// Not preloaded: it only sets short labels, where a late swap from the
// fallback is barely visible, so pages do not pay for another early request.
const dmMono = localFont({
  src: [
    { path: "./fonts/dm-mono-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-mono-latin-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-dm-mono",
});

// Keep one canonical GA4 destination and exclude Vercel previews from
// production analytics and tag diagnostics.
const GA4_MEASUREMENT_ID = "G-BRBGMB3BTW";
const GOOGLE_ADS_ID = "AW-18301008520";
const shouldLoadTracking =
  process.env.NODE_ENV === "production" &&
  process.env.VERCEL_ENV !== "preview";

export const metadata: Metadata = {
  title: {
    default: "F1 Composite — Pultruded FRP Profiles Manufacturer",
    template: "%s | F1 Composite",
  },
  description:
    "Pultruded FRP profiles from FengDu's 370-line production network: fiberglass structural shapes, custom sections, window and door profiles, grating and rebar.",
  metadataBase: new URL("https://www.f1composite.com"),
  robots: indexableRobots,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "F1 Composite",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION && {
      google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
    }),
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION && {
      other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION },
    }),
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.f1composite.com/#website",
  url: "https://www.f1composite.com",
  name: "F1 Composite",
  alternateName: "Chongqing F1 Composites Co., Ltd.",
  description:
    "Pultruded FRP profiles manufacturer — fiberglass structural shapes, FRP window frames, gratings & decks, and custom pultrusions to EN 13706 and ASTM D3917.",
  inLanguage: "en",
  publisher: { "@id": "https://www.f1composite.com/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: "https://www.f1composite.com/search?q={search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmMono.variable}`}>
      <head>
        {shouldLoadTracking && (
          /* Consent Mode v2: defaults (denied in the EEA, UK and Switzerland)
             and any stored choice are queued synchronously before gtag.js loads. */
          <script
            id="google-ads-init"
            dangerouslySetInnerHTML={{
              __html: consentBootstrapScript([GA4_MEASUREMENT_ID, GOOGLE_ADS_ID]),
            }}
          />
        )}
      </head>
      <body className="min-h-screen font-sans antialiased">
        {/* Skip-to-content link (WCAG 2.4.1) — visually hidden until focused. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-[16px] focus:top-[10px] focus:z-[100] focus:rounded-control focus:bg-white focus:px-[16px] focus:py-[8px] focus:text-t1 focus:shadow-card focus:outline focus:outline-2 focus:outline-teal"
        >
          Skip to content
        </a>
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
        <Navbar />
        <SearchPalette />
        <main id="main" className="pt-[72px]">{children}</main>
        <Footer />
        {/* Field RUM for Core Web Vitals (LCP/INP/CLS) — privacy-safe, no cookies.
            Requires Speed Insights enabled in the Vercel project dashboard. */}
        <SpeedInsights />
        {/* First-party, cookie-free pageview collection for Vercel Web Analytics. */}
        <Analytics />
        {/* GA4 + Google Ads use the unified gtag() initialization above; the
            banner records the visitor's choice and updates consent. */}
        <CookieConsent />
        <Suspense fallback={null}><AcquisitionTracker /></Suspense>
        {/* WhatsApp / email / phone click events, and the mobile quote + WhatsApp bar. */}
        <ContactClickTracker />
        <MobileContactBar />
        {/* Load gtag.js after hydration so it does not compete with critical CSS,
            self-hosted fonts, or the LCP hero image; dataLayer above replays in order. */}
        {shouldLoadTracking && (
          <Script
            id="google-ads-base"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
        )}
        {/* Ahrefs is secondary analytics. Load it during browser idle time so it
            cannot compete with the page's LCP image or primary content. */}
        <Script
          id="ahrefs-web-analytics"
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="CFDhVpS55aoWtGuYtrx1Cw"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
