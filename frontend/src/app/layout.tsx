import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const SITE_URL = "https://psychedelicsafari.guide";
const SITE_TITLE = "Psychedelic Safari | Curated Wellness Tourism in South Africa";
const SITE_DESCRIPTION =
  "Curated psychedelic wellness retreats in South Africa. Small-group experiences with professional facilitation, safety screening, and integration support.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "psychedelic tourism South Africa",
    "ibogaine retreat South Africa",
    "psychedelic wellness retreat",
    "integration support psychedelics",
    "Cape Town retreats",
    "guided psychedelic experience",
  ],
  authors: [{ name: "Psychedelic Safari" }],
  creator: "Psychedelic Safari",
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "Psychedelic Safari",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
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
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="h-full">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Psychedelic Safari",
            url: SITE_URL,
            description: SITE_DESCRIPTION,
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Psychedelic Safari",
            url: SITE_URL,
            description: SITE_DESCRIPTION,
          }}
        />
        {children}
      </body>
    </html>
  );
}
