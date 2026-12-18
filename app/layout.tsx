import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SoraSignals — Crypto Arbitrage Intelligence",
  description:
    "Discover crypto arbitrage opportunities across centralized and decentralized exchanges with fee-aware profitability estimates, liquidity insights, and market intelligence.",
  metadataBase: new URL("https://sorasignals.com"),
  openGraph: {
    title: "SoraSignals — Precision in Every Spread",
    description:
      "Compare CEX and DEX spreads, evaluate up to 50 levels of order book depth, and estimate net returns after fees before moving capital.",
    type: "website",
    siteName: "SoraSignals",
  },
  twitter: {
    card: "summary_large_image",
    title: "SoraSignals — Crypto Arbitrage Intelligence",
    description:
      "Fee-aware crypto arbitrage intelligence across centralized and decentralized exchanges.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111418" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${geistSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[8px] focus:bg-btn-primary-bg focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-btn-primary-text"
          >
            Skip to main content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
