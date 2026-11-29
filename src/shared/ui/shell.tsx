import Link from "next/link";
import type { ReactNode } from "react";
import type { Copy } from "@/shared/i18n/ru";
import type { Locale } from "@/shared/lib/locale";
import { withLang } from "@/shared/lib/locale";
import { AcidIntro } from "@/shared/ui/acid-intro";
import { AcidStage } from "@/shared/ui/acid-stage";

export function Shell({
  locale,
  copy,
  path,
  children,
  videoOnly = false,
}: {
  locale: Locale;
  copy: Copy;
  path: string;
  children: ReactNode;
  videoOnly?: boolean;
}) {
  const links = [
    { href: "/", label: copy.nav.home },
    { href: "/clips", label: copy.nav.clips },
    { href: "/music", label: copy.nav.music },
    { href: "/vids", label: copy.nav.vids },
    { href: "/movies", label: copy.nav.movies },
    { href: "/sites", label: copy.nav.sites },
    { href: "/hacks", label: copy.nav.hacks },
    { href: "/about", label: copy.nav.about },
  ];

  return (
    <div className={`acid-shell${videoOnly ? " is-video-only" : ""}`}>
      <AcidIntro brand={copy.brand} />

      <header className="acid-nav">
        <Link href={withLang("/", locale)} className="acid-brand">
          {copy.brand}
        </Link>
        <nav className="acid-links" aria-label="main">
          {links.map((item, i) => (
            <Link
              key={item.href}
              href={withLang(item.href, locale)}
              aria-current={path === item.href ? "page" : undefined}
              style={{ ["--tab-i" as string]: i }}
              className="acid-tab"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="acid-lang">
          <Link
            href={path}
            aria-current={locale === "en" ? "true" : undefined}
          >
            EN
          </Link>
          <Link
            href={withLang(path, "ru")}
            aria-current={locale === "ru" ? "true" : undefined}
          >
            RU
          </Link>
        </div>
      </header>

      {videoOnly ? (
        <main className="acid-main acid-main-video">{children}</main>
      ) : (
        <main className="acid-main">
          <AcidStage>{children}</AcidStage>
        </main>
      )}
    </div>
  );
}
