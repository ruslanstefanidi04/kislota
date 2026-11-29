import type { Metadata } from "next";
import { music } from "@/shared/data/catalog";
import { getCopy, getLocale } from "@/shared/lib/locale";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
import { Shell } from "@/shared/ui/shell";
import { TrackList } from "@/shared/ui/track-grid";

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
    title: copy.music.h1,
    description: copy.lead,
    alternates: {
      canonical:
        locale === "en" ? `${getSiteUrl()}/music?lang=en` : `${getSiteUrl()}/music`,
      languages: {
        ru: `${getSiteUrl()}/music`,
        en: `${getSiteUrl()}/music?lang=en`,
        "x-default": `${getSiteUrl()}/music`,
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function MusicPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const locale = getLocale(sp);
  const copy = getCopy(locale);

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: copy.nav.home, item: getSiteUrl() },
      {
        "@type": "ListItem",
        position: 2,
        name: copy.music.h1,
        item: `${getSiteUrl()}/music`,
      },
    ],
  };

  return (
    <Shell locale={locale} copy={copy} path="/music">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <section className="acid-hero">
        <h1>{copy.music.h1}</h1>
      </section>
      <section className="acid-section">
        {music.length ? (
          <TrackList tracks={music} />
        ) : (
          <p>{copy.music.empty}</p>
        )}
      </section>
    </Shell>
  );
}
