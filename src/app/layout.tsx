import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://oatmeal.app";
const TITLE = "Oatmeal — AI Nutrition Companion | Track Meals with AI";
const DESCRIPTION =
  "Oatmeal is the #1 AI-powered nutrition tracker. Log meals with text, voice, or photo. Get personalized macro insights, streak tracking, and smart nutrition coaching. Download free on iOS & Android.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9f8" },
    { media: "(prefers-color-scheme: dark)", color: "#1d2420" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Oatmeal",
  },
  description: DESCRIPTION,
  applicationName: "Oatmeal",
  keywords: [
    "AI nutrition tracker",
    "macro tracker app",
    "meal logging app",
    "AI diet companion",
    "calorie counter AI",
    "voice meal logging",
    "photo meal tracking",
    "nutrition coaching",
    "healthy eating app",
    "macro counting",
    "oatmeal app",
    "AI food tracker",
    "diet tracking",
    "personalized nutrition",
  ],
  authors: [{ name: "Oatmeal Inc", url: SITE_URL }],
  creator: "Oatmeal Inc",
  publisher: "Oatmeal Inc",
  category: "Health & Fitness",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Oatmeal",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Oatmeal — AI Nutrition Companion",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/logo.png"],
    creator: "@oatmealapp",
  },
  icons: {
    icon: [{ url: "/logo.png", sizes: "any" }],
    apple: [{ url: "/logo.png" }],
  },
  manifest: "/manifest.json",
};

/* ─── JSON-LD Structured Data ─── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Oatmeal",
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS, Android",
  description: DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/logo.png`,
  author: {
    "@type": "Organization",
    name: "Oatmeal Inc",
    url: SITE_URL,
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "2847",
    bestRating: "5",
    worstRating: "1",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Oatmeal Inc",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  sameAs: [
    "https://twitter.com/oatmealapp",
    "https://instagram.com/oatmealapp",
    "https://facebook.com/oatmealapp",
    "https://youtube.com/@oatmealapp",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
