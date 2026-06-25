import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const SITE = "https://norden-lemon.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Norden | Precision Ammunition, Bullets & Cartridge Cases",
  description:
    "Norden builds match-grade ammunition, bullets and cartridge cases for competitive shooters, hunters and reloaders who refuse to compromise on accuracy.",
  keywords: ["ammunition", "rimfire", "centerfire", "bullets", "cartridge cases", "reloading", "precision rifle", "Norden"],
  authors: [{ name: "Paliy" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Norden",
    title: "Norden | Precision Ammunition",
    description:
      "Match-grade ammunition, bullets and cartridge cases for shooters, hunters and reloaders who count every millimetre.",
    url: SITE,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Norden — Precision Ammunition" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Norden | Precision Ammunition",
    description: "Match-grade ammunition, bullets and cartridge cases built for accuracy.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={outfit.variable} suppressHydrationWarning>
      <head>
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
