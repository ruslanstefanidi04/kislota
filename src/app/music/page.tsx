import type { Metadata } from "next";
import {
  MUSIC_ORDER,
  music,
  type MusicCategory,
} from "@/shared/data/catalog";
import { getCopy, getLocale } from "@/shared/lib/locale";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
import { CatBar } from "@/shared/ui/cat-bar";
import { Shell } from "@/shared/ui/shell";
import { TrackList } from "@/shared/ui/track-grid";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; cat?: string }>;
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
        locale === "ru" ? `${getSiteUrl()}/music?lang=ru` : `${getSiteUrl()}/music`,
      languages: {
        en: `${getSiteUrl()}/music`,
        ru: `${getSiteUrl()}/music?lang=ru`,
        "x-default": `${getSiteUrl()}/music`,
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

function isCat(value?: string): value is MusicCategory {
  return !!value && (MUSIC_ORDER as string[]).includes(value);
}

export default async function MusicPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; cat?: string }>;
}) {
  const sp = await searchParams;
  const locale = getLocale(sp);
  const copy = getCopy(locale);
  const active = isCat(sp.cat) ? sp.cat : null;
  const list = active
    ? music[active]
    : MUSIC_ORDER.flatMap((key) => music[key]);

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
      <h1 className="sr-only">{copy.music.h1}</h1>
      <CatBar
        basePath="/music"
        locale={locale}
        allLabel={copy.music.all}
        active={active}
        items={MUSIC_ORDER.map((key) => ({
          key,
          label: copy.cats.music[key],
          count: music[key].length,
        }))}
      />
      <section className="acid-section">
        {list.length ? (
          <TrackList tracks={list} />
        ) : (
          <p>{copy.music.empty}</p>
        )}
      </section>
    </Shell>
  );
}
