import type { Metadata } from "next";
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
    title: copy.hacks.h1,
    description: copy.lead,
    alternates: {
      canonical:
        locale === "en" ? `${getSiteUrl()}/hacks?lang=en` : `${getSiteUrl()}/hacks`,
      languages: {
        ru: `${getSiteUrl()}/hacks`,
        en: `${getSiteUrl()}/hacks?lang=en`,
        "x-default": `${getSiteUrl()}/hacks`,
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function HacksPage({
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
        name: copy.hacks.h1,
        item: `${getSiteUrl()}/hacks`,
      },
    ],
  };

  return (
    <Shell locale={locale} copy={copy} path="/hacks">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <h1 className="sr-only">{copy.hacks.h1}</h1>
      <section className="acid-hacks">
        {copy.hacks.items.map((item, i) => (
          <article
            key={`${item.tag}-${item.title}`}
            className="acid-hack"
            style={{ ["--card-i" as string]: i }}
          >
            <span className="acid-hack-tag">{item.tag}</span>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </article>
        ))}
      </section>
    </Shell>
  );
}
