import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { EB_Garamond, Inter, Space_Grotesk, Syne } from "next/font/google";
import Script from "next/script";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const SITE_URL = "https://psychedelicsafari.guide";
const SITE_TITLE = "Psychedelic Safari | Curated Wellness Tourism in South Africa";
const SITE_DESCRIPTION =
  "Cape Town's premier curated guide network for psychedelic wellness, festival adventures, and sacred site exploration. Private tours, forest walks, and ceremony experiences rooted in South African landscape and indigenous knowledge.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Psychedelic Safari",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "psychedelic tourism South Africa",
    "plant medicine retreat South Africa",
    "psychedelic wellness retreat Cape Town",
    "integration support psychedelics",
    "Cape Town forest tours",
    "guided psychedelic experience",
    "conscious festival tours South Africa",
    "Newlands Forest walks",
    "sacred site tours Cape Town",
    "plant medicine retreat South Africa",
  ],
  authors: [{ name: "Psychedelic Safari" }],
  creator: "Psychedelic Safari",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "Psychedelic Safari",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Psychedelic Safari - Curated wellness tourism in the wild edge of Southern Africa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ebGaramond.variable} ${syne.variable} ${spaceGrotesk.variable} h-full`}
    >
      {/* Blocking theme script — runs before paint so dark-mode users never see a flash.
          Must NOT be managed by React (no data-theme prop on <html>) so React reconciliation
          cannot reset the attribute on client navigations. Matches the design's approach exactly:
          document.documentElement.setAttribute("data-theme", theme) */}
      <Script id="theme-init" strategy="beforeInteractive">{`
        (function(){try{var t=localStorage.getItem('ps-theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light');}catch(e){document.documentElement.setAttribute('data-theme','light');}})();
      `}</Script>
      <body className="h-full">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Psychedelic Safari",
            url: SITE_URL,
            description: SITE_DESCRIPTION,
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+27-79-523-6855",
              contactType: "customer service",
            },
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "TouristInformationCenter",
            name: "Psychedelic Safari",
            url: SITE_URL,
            address: {
              "@type": "PostalAddress",
              streetAddress: "10 Orchard Heights",
              addressLocality: "Newlands",
              addressRegion: "Western Cape",
              addressCountry: "ZA",
            },
            description: SITE_DESCRIPTION,
          }}
        />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
