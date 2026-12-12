import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";

// Geist (UI + headings) · Instrument Serif (italic accents) · Geist Mono (labels/code)
const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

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
    images: ["/images/profile.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1e8" },
    { media: "(prefers-color-scheme: dark)", color: "#12100e" },
  ],
};

// Runs before paint: applies a saved "dark" choice so there's no theme flash. Light is the default.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
