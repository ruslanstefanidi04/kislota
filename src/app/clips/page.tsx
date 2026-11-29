import type { Metadata } from "next";
import { CLIP_ORDER, clips } from "@/shared/data/catalog";
import { getCopy, getLocale } from "@/shared/lib/locale";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
import { Shell } from "@/shared/ui/shell";
import { TrackGrid } from "@/shared/ui/track-grid";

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
    title: copy.clips.h1,
    description: copy.lead,
    alternates: {
      canonical:
        locale === "ru" ? `${getSiteUrl()}/clips?lang=ru` : `${getSiteUrl()}/clips`,
      languages: {
        en: `${getSiteUrl()}/clips`,
        ru: `${getSiteUrl()}/clips?lang=ru`,
        "x-default": `${getSiteUrl()}/clips`,
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function ClipsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const locale = getLocale(sp);
  const copy = getCopy(locale);
  const list = CLIP_ORDER.flatMap((key) => clips[key]);

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: copy.nav.home, item: getSiteUrl() },
      {
        "@type": "ListItem",
        position: 2,
        name: copy.clips.h1,
        item: `${getSiteUrl()}/clips`,
      },
    ],
  };

  return (
    <Shell locale={locale} copy={copy} path="/clips">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <h1 className="sr-only">{copy.clips.h1}</h1>
      <section className="acid-section">
        {list.length ? (
          <TrackGrid tracks={list} />
        ) : (
          <p>{copy.clips.empty}</p>
        )}
      </section>
    </Shell>
  );
}
