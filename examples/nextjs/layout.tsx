// app/layout.tsx — Aurynix fonts, theme and metadata, the same setup as aurynix.dev.
// 1) npm i github:Aurynix/aurynix-brand#v2.0.2
// 2) copy favicon/icon.svg → app/icon.svg, favicon/apple-touch-icon.png → app/apple-icon.png,
//    favicon/favicon.ico → app/favicon.ico, social/og-en.png → app/opengraph-image.png,
//    and the logo/ files you use → public/brand/
// 3) app/globals.css:
//      @import "tailwindcss";
//      @import "@aurynix/brand/tailwind.css";          // aurynix.dev names (bg-surface, text-ink…)
//    or, in a shadcn/ui app:
//      @import "@aurynix/brand/tailwind-shadcn.css";   // shadcn names (bg-background, bg-primary…)
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans_Arabic, Instrument_Sans, JetBrains_Mono, Reem_Kufi } from "next/font/google";
import { brand, themeColor, themeScript } from "@aurynix/brand";
import "./globals.css";

// Self-hosted at build time by next/font. The variable names are the ones the brand font stacks read.
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" }); // headings
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], display: "swap" }); // body, UI
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" }); // labels, figures
const reem = Reem_Kufi({ variable: "--font-reem", subsets: ["arabic"], weight: ["500", "700"], display: "swap" }); // Arabic headings
const plexArabic = IBM_Plex_Sans_Arabic({ variable: "--font-plex-ar", subsets: ["arabic"], weight: ["400", "600"], display: "swap" }); // Arabic body

const fonts = [bricolage, instrument, jetbrains, reem, plexArabic].map((f) => f.variable).join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: `${brand.name} — ${brand.tagline}`, template: `%s · ${brand.name}` },
  description: brand.description,
  applicationName: brand.name,
};

export const viewport: Viewport = { themeColor };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // For an Arabic page use lang="ar" dir="rtl"; base.css switches the heading font and spacing.
    // data-theme / data-theme-mode are set by themeScript before paint, so React must not complain about them.
    <html lang="en" dir="ltr" className={`${fonts} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
