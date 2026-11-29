import Link from "next/link";
import { CLIP_ORDER, clips, music } from "@/shared/data/catalog";
import { getCopy, getLocale, withLang } from "@/shared/lib/locale";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
import { RandomButton } from "@/shared/ui/random-button";
import { Shell } from "@/shared/ui/shell";
import type { Metadata } from "next";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const locale = getLocale(sp);
  const copy = getCopy(locale);
  const index = shouldIndexSite();
  return {
    title: { absolute: `${copy.brand} · ${copy.tagline}` },
    description: copy.lead,
    alternates: {
      canonical: locale === "en" ? `${getSiteUrl()}/?lang=en` : getSiteUrl(),
      languages: {
        ru: getSiteUrl(),
        en: `${getSiteUrl()}/?lang=en`,
        "x-default": getSiteUrl(),
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const locale = getLocale(sp);
  const copy = getCopy(locale);
  const clipCount = CLIP_ORDER.reduce((n, key) => n + clips[key].length, 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: copy.brand,
        url: getSiteUrl(),
        description: copy.lead,
        inLanguage: locale === "en" ? "en" : "ru",
      },
      {
        "@type": "WebPage",
        name: copy.home.h1,
        url: getSiteUrl(),
        description: copy.lead,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".acid-hero h1"],
        },
      },
    ],
  };

  return (
    <Shell locale={locale} copy={copy} path="/">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="acid-hero">
        <h1>{copy.home.h1}</h1>
        <div className="acid-cta-row">
          <Link className="acid-btn" href={withLang("/clips", locale)}>
            {copy.home.ctaClips}
          </Link>
          <Link className="acid-btn ghost" href={withLang("/music", locale)}>
            {copy.home.ctaMusic}
          </Link>
          <Link className="acid-btn ghost" href={withLang("/sites", locale)}>
            {copy.home.ctaSites}
          </Link>
          <Link className="acid-btn ghost" href={withLang("/hacks", locale)}>
            {copy.home.ctaHacks}
          </Link>
          <RandomButton label={copy.home.ctaRandom} />
        </div>
      </section>

      <div className="acid-marquee" aria-hidden>
        <div className="acid-marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              {copy.brand} · {clipCount} · {music.length} · PSYCH · VIBE · TECHNO ·{" "}
            </span>
          ))}
        </div>
      </div>
    </Shell>
  );
}
