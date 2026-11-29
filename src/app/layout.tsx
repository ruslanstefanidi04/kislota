import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
import { BgVideo } from "@/shared/ui/bg-video";
import "./globals.css";

const display = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
});

const body = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "КИСЛОТА",
    template: "%s · КИСЛОТА",
  },
  description: "КИСЛОТА - клипы и музыка.",
  robots: shouldIndexSite()
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "КИСЛОТА",
    title: "КИСЛОТА",
    description: "КИСЛОТА - клипы и музыка.",
  },
  twitter: {
    card: "summary_large_image",
    title: "КИСЛОТА",
    description: "КИСЛОТА - клипы и музыка.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable}`}>
      <body>
        <BgVideo />
        <div className="acid-veil" aria-hidden />
        <div className="acid-noise" aria-hidden />
        {children}
      </body>
    </html>
  );
}
