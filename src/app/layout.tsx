import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { site } from "@/data/site";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { ORG_ID } from "@/lib/structuredData";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import RouteTransition from "@/components/ui/RouteTransition";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Google Search Console ownership check.
  verification: {
    google: "rl2IGjb2-1Ljfgxs0D_OWf_nP52hLtDoMw5oHBfBUHw",
    // Bing Webmaster Tools. Keep it: removing the tag unverifies the site.
    other: { "msvalidate.01": "7692501C7253980C0B2DE4A17787589F" },
  },
  title: {
    default: "Bytes Platform. We Build Intelligent Digital Experiences",
    template: "%s · Bytes Platform",
  },
  description:
    "Bytes Platform is a Texas-based digital studio building websites, mobile apps, AI automation, and CRM platforms, with SEO and digital marketing to help businesses grow.",
  keywords: [
    "AI development studio",
    "AI agents",
    "AI automation",
    "web application development",
    "mobile app development",
    "CRM development",
    "SaaS product development",
    "custom software development",
    "digital transformation",
    "Bytes Platform",
    "Bytes Platform",
  ],
  authors: [{ name: "Bytes Platform" }],
  creator: "Bytes Platform",
  publisher: "Bytes Platform",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: "Bytes Platform",
    title: "Bytes Platform. We Build Intelligent Digital Experiences",
    description:
      "AI-powered products, scalable applications and intelligent systems, designed and engineered in-house.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bytes Platform. We Build Intelligent Digital Experiences",
    description:
      "AI-powered products, scalable applications and intelligent systems, designed and engineered in-house.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f2ea",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: site.name,
  legalName: site.legalName,
  alternateName: "BytesPlatform",
  url: site.url,
  logo: `${site.url}/icon.svg`,
  image: `${site.url}${SHARE_IMAGE.url}`,
  description:
    "AI development and digital marketing company in Denton, Texas, building AI-powered products, web and mobile applications, CRM platforms and intelligent automation, and providing SEO, AI search visibility, paid advertising and social media marketing.",
  email: site.email,
  telephone: site.phoneHref.slice(4),
  sameAs: Object.values(site.social),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: "TX",
    postalCode: site.address.postalCode,
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Denton, TX" },
    { "@type": "AdministrativeArea", name: "Denton County, TX" },
    { "@type": "AdministrativeArea", name: "Dallas-Fort Worth, TX" },
    { "@type": "Country", name: "United States" },
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "AI Agents",
    "Automation",
    "Web Application Development",
    "Mobile Application Development",
    "CRM Platforms",
    "SaaS",
    "Custom Software Development",
    "Digital Transformation",
    "Digital Marketing",
    "Search Engine Optimization",
    "Local SEO",
    "AI Search Optimization",
    "Pay-Per-Click Advertising",
    "Social Media Marketing",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={inter.variable}
      // The hold script below marks <html> before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Runs as the HTML parses, before first paint and long before the JS
            bundle: holds every CSS intro (and their failsafes) under the
            loader from the very first frame. RouteTransition releases it; if
            the loader never comes alive, let go with its own 8s failsafe. */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.setAttribute('data-site-loading','');d.setAttribute('data-site-transition','');setTimeout(function(){if(!document.querySelector('[data-live]')){d.removeAttribute('data-site-loading');d.removeAttribute('data-site-transition')}},8000)}}catch(e){}`,
          }}
        />
        {/* Google Tag Manager, which loads Google Analytics (GA4). Its tags fire
            off the gtag('js') call below. */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MWRGBJDX" />
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());`,
          }}
        />
        {/* Google's preferred-sources runtime. Our own GoogleSourceButton calls
            its addPreferredSource() API to open Google's "Add as a preferred
            source" popup; if this script is blocked, the button is a plain link. */}
        <script async src="https://news.google.com/swg/js/v1/publisher.js" />
      </head>
      <body className="relative antialiased">
        <Script id="restart-on-refresh" strategy="beforeInteractive">
          {`if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
            history.scrollRestoration = 'manual';
            if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          }`}
        </Script>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-paper"
        >
          Skip to content
        </a>
        {/* First in the body: the HTML streams, so the loader must arrive
            (and paint) before any of the page beneath it. */}
        <RouteTransition />
        <main id="main">{children}</main>
        <ScrollIndicator />
      </body>
    </html>
  );
}
