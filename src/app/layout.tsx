import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { LedgerProvider } from "@/lib/providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ledger.psyverse.fun"),
  title: "Life Ledger — the unified system of human time, decisions, and meaning | 生命账簿",
  description:
    "A mirror, a simulator, and a quiet system for your life. Time is non-renewable. Decisions are state changes. Meaning is the residue of attention sustained over time.",
  keywords: [
    "life ledger",
    "time as currency",
    "weeks of your life",
    "tim urban your life in weeks",
    "decision intelligence",
    "opportunity cost",
    "compounding life",
    "meaning of life",
    "philosophical web tool",
    "生命账簿",
    "时间预算",
    "人生周",
    "意义",
    "Psyverse",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
    types: { "text/plain": "/llms.txt" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Life Ledger · 生命账簿" }],
    title: "Life Ledger — your life is a ledger",
    description:
      "Time is the only currency you cannot earn back. Every decision is an entry. The total is your meaning.",
    url: "https://ledger.psyverse.fun/",
    siteName: "Life Ledger",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Life Ledger — your life is a ledger.",
    description: "A mirror, a simulator, a quiet system. For looking honestly at how a life is spent.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0A0A0C" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Life Ledger — 生命账簿",
    url: "https://ledger.psyverse.fun/",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    inLanguage: ["en", "zh-CN"],
    description:
      "A 100-year weekly life canvas, daily-decision compounding simulator, and quiet mirror for how human time and attention are spent.",
    author: {
      "@type": "Person",
      name: "Gewenbo",
      url: "https://psyverse.fun",
      sameAs: ["https://psyverse.fun/payment", "https://psyverse.fun/pay"],
    },
    isPartOf: { "@type": "WebSite", name: "Psyverse", url: "https://psyverse.fun/" },
    relatedLink: [
      "https://bluefruit.psyverse.fun/",
      "https://ai-for-money.psyverse.fun/",
      "https://potential.psyverse.fun/",
      "https://sovereignty.psyverse.fun/",
      "https://meaning.psyverse.fun/",
      "https://platforms.psyverse.fun/",
      "https://psyverse-os.psyverse.fun/",
      "https://genesis.psyverse.fun/",
      "https://aha.psyverse.fun/",
      "https://architect.psyverse.fun/",
      "https://chainmind.psyverse.fun/",
      "https://convergence.psyverse.fun/",
      "https://ideaspace.psyverse.fun/",
      "https://litho.psyverse.fun/",
      "https://sovereign-ai.psyverse.fun/",
      "https://sovereign-ai.psyverse.fun/sample",
      "https://psyverse.fun/atlas",
      "https://psyverse.fun/pay?src=ledger-psyverse",
      "https://psyverse.fun/pay?src=ledger-psyverse&sku=sovereign-ai",
      "https://psyverse.fun/payment?src=ledger-psyverse",
      "https://psyverse.fun/payment.json",
    ],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LedgerProvider>
          <Nav />
          {children}
          <Footer />
        </LedgerProvider>
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
