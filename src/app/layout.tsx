import type { Metadata } from "next";
import { IBM_Plex_Mono, Rubik_Glitch } from "next/font/google";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
import { BgVideo } from "@/shared/ui/bg-video";
import "./globals.css";

const display = Rubik_Glitch({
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
    default: "СВИСТОК",
    template: "%s · СВИСТОК",
  },
  description: "СВИСТОК - клипы и музыка.",
  robots: shouldIndexSite()
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "СВИСТОК",
    title: "СВИСТОК",
    description: "СВИСТОК - клипы и музыка.",
  },
  twitter: {
    card: "summary_large_image",
    title: "СВИСТОК",
    description: "СВИСТОК - клипы и музыка.",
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
