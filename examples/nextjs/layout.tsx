// app/layout.tsx — Aurynix fonts, theme and metadata, the same setup as aurynix.dev.
// 1) npm i github:Aurynix/aurynix-brand#v1.0.0
// 2) copy favicon/icon.svg → app/icon.svg, favicon/apple-touch-icon.png → app/apple-icon.png,
//    favicon/favicon.ico → app/favicon.ico, social/og-default.png → app/opengraph-image.png
// 3) app/globals.css:
//      @import "tailwindcss";
//      @import "@aurynix/brand/tailwind.css";          // aurynix.dev names (bg-surface, text-ink…)
//    or, in a shadcn/ui app:
//      @import "@aurynix/brand/tailwind-shadcn.css";   // shadcn names (bg-background, bg-primary…)
import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import { brand, themeColor, themeScript } from "@aurynix/brand";
import "./globals.css";

// Self-hosted at build time by next/font. The variable names are the ones the brand font stack reads.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
// Inter has no Arabic glyphs, so the browser falls back to Cairo for them.
const cairo = Cairo({ variable: "--font-arabic", subsets: ["arabic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { default: `${brand.name} — ${brand.tagline}`, template: `%s · ${brand.name}` },
  description: brand.description,
  applicationName: brand.name,
};

export const viewport: Viewport = { themeColor };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme is set by themeScript before paint, so React must not complain about it.
    <html lang="en" className={`${inter.variable} ${cairo.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
