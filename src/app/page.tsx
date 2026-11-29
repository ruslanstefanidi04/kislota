import { getCopy, getLocale } from "@/shared/lib/locale";
import { getSiteUrl, shouldIndexSite } from "@/shared/lib/site";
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
    title: { absolute: copy.brand },
    description: copy.lead,
    alternates: {
      canonical: locale === "ru" ? `${getSiteUrl()}/?lang=ru` : getSiteUrl(),
      languages: {
        en: getSiteUrl(),
        ru: `${getSiteUrl()}/?lang=ru`,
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
        name: copy.brand,
        url: getSiteUrl(),
        description: copy.lead,
      },
    ],
  };

  return (
    <Shell locale={locale} copy={copy} path="/" videoOnly>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">{copy.brand}</h1>
    </Shell>
  );
}
