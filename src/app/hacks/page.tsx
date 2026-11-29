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
        locale === "ru" ? `${getSiteUrl()}/hacks?lang=ru` : `${getSiteUrl()}/hacks`,
      languages: {
        en: `${getSiteUrl()}/hacks`,
        ru: `${getSiteUrl()}/hacks?lang=ru`,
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

  let cardI = 0;

  return (
    <Shell locale={locale} copy={copy} path="/hacks">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <h1 className="sr-only">{copy.hacks.h1}</h1>
      <div className="acid-hack-sections">
        {copy.hacks.sections.map((section) => (
          <section key={section.title} className="acid-hack-section">
            <h2 className="acid-hack-section-title">{section.title}</h2>
            <div className="acid-hacks">
              {section.items.map((item) => {
                const i = Math.min(cardI++, 28);
                return (
                  <article
                    key={`${section.title}-${item.tag}-${item.title}`}
                    className="acid-hack"
                    style={{ ["--card-i" as string]: i }}
                  >
                    <span className="acid-hack-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </Shell>
  );
}
