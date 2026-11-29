import type { Metadata } from "next";
import { weirdSites } from "@/shared/data/sites";
import { getCopy, getLocale } from "@/shared/lib/locale";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
import { Shell } from "@/shared/ui/shell";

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
    title: copy.sites.h1,
    description: copy.lead,
    alternates: {
      canonical:
        locale === "ru" ? `${getSiteUrl()}/sites?lang=ru` : `${getSiteUrl()}/sites`,
      languages: {
        en: `${getSiteUrl()}/sites`,
        ru: `${getSiteUrl()}/sites?lang=ru`,
        "x-default": `${getSiteUrl()}/sites`,
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function SitesPage({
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
        name: copy.sites.h1,
        item: `${getSiteUrl()}/sites`,
      },
    ],
  };

  return (
    <Shell locale={locale} copy={copy} path="/sites">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <h1 className="sr-only">{copy.sites.h1}</h1>
      <section className="acid-sites">
        {weirdSites.length ? (
          weirdSites.map((site, i) => (
            <a
              key={site.id}
              className="acid-site"
              href={site.url}
              target="_blank"
              rel="noreferrer"
              style={{ ["--card-i" as string]: Math.min(i, 28) }}
            >
              <strong>{site.title}</strong>
              <span>{new URL(site.url).hostname}</span>
            </a>
          ))
        ) : (
          <p>{copy.sites.empty}</p>
        )}
      </section>
    </Shell>
  );
}
