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
    title: copy.about.h1,
    description: copy.about.body,
    alternates: {
      canonical:
        locale === "en" ? `${getSiteUrl()}/about?lang=en` : `${getSiteUrl()}/about`,
      languages: {
        ru: `${getSiteUrl()}/about`,
        en: `${getSiteUrl()}/about?lang=en`,
        "x-default": `${getSiteUrl()}/about`,
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const sp = await searchParams;
  const locale = getLocale(sp);
  const copy = getCopy(locale);

  return (
    <Shell locale={locale} copy={copy} path="/about">
      <section className="acid-hero">
        <h1 className="sr-only">{copy.about.h1}</h1>
        <p className="acid-lead">{copy.about.body}</p>
      </section>
    </Shell>
  );
}
