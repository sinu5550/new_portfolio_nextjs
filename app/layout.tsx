import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Intisar Ahmed Siyan — Full-Stack Software Engineer",
    template: "%s · Intisar Ahmed Siyan",
  },
  description:
    "Full-stack software engineer building fast, scalable products with Next.js, TypeScript, NestJS and Django.",
  keywords: ["Intisar Ahmed Siyan", "Full-Stack Developer", "Next.js", "TypeScript", "NestJS", "Portfolio"],
  authors: [{ name: "Intisar Ahmed Siyan" }],
  openGraph: {
    type: "website",
    title: "Intisar Ahmed Siyan — Full-Stack Software Engineer",
    description: "Fast, scalable products — from multi-tenant backends to polished interfaces.",
    images: ["/images/profile.png"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#07080a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
