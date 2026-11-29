import type { Metadata } from "next";
import { movies } from "@/shared/data/catalog";
import { getCopy, getLocale } from "@/shared/lib/locale";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
import { Shell } from "@/shared/ui/shell";
import { MovieGrid } from "@/shared/ui/movie-grid";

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
    title: copy.movies.h1,
    description: copy.lead,
    alternates: {
      canonical:
        locale === "ru"
          ? `${getSiteUrl()}/movies?lang=ru`
          : `${getSiteUrl()}/movies`,
      languages: {
        en: `${getSiteUrl()}/movies`,
        ru: `${getSiteUrl()}/movies?lang=ru`,
        "x-default": `${getSiteUrl()}/movies`,
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function MoviesPage({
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
        name: copy.movies.h1,
        item: `${getSiteUrl()}/movies`,
      },
    ],
  };

  return (
    <Shell locale={locale} copy={copy} path="/movies">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }}
      />
      <h1 className="sr-only">{copy.movies.h1}</h1>
      <section className="acid-section">
        {movies.length ? (
          <MovieGrid movies={movies} />
        ) : (
          <p>{copy.movies.empty}</p>
        )}
      </section>
    </Shell>
  );
}
