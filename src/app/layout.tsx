import type { Metadata } from "next";
import { IBM_Plex_Mono, Russo_One } from "next/font/google";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
import { BgVideo } from "@/shared/ui/bg-video";
import "./globals.css";

const display = Russo_One({
  weight: "400",
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
});

const body = IBM_Plex_Mono({
  weight: ["400", "600", "700"],
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "SVISTOK",
    template: "%s · SVISTOK",
  },
  description: "SVISTOK - clips and music.",
  robots: shouldIndexSite()
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "SVISTOK",
    title: "SVISTOK",
    description: "SVISTOK - clips and music.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SVISTOK",
    description: "SVISTOK - clips and music.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body>
        <BgVideo />
        <div className="acid-veil" aria-hidden />
        <div className="acid-noise" aria-hidden />
        {children}
      </body>
    </html>
  );
}
