import type { Metadata } from "next";
import { vids } from "@/shared/data/catalog";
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
    title: copy.vids.h1,
    description: copy.lead,
    alternates: {
      canonical:
        locale === "ru" ? `${getSiteUrl()}/vids?lang=ru` : `${getSiteUrl()}/vids`,
      languages: {
        en: `${getSiteUrl()}/vids`,
        ru: `${getSiteUrl()}/vids?lang=ru`,
        "x-default": `${getSiteUrl()}/vids`,
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function VidsPage({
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
        name: copy.vids.h1,
        item: `${getSiteUrl()}/vids`,
      },
    ],
  };

  return (
    <Shell locale={locale} copy={copy} path="/vids">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <h1 className="sr-only">{copy.vids.h1}</h1>
      <section className="acid-section">
        {vids.length ? (
          <TrackGrid tracks={vids} />
        ) : (
          <p>{copy.vids.empty}</p>
        )}
      </section>
    </Shell>
  );
}
