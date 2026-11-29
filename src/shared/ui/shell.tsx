import Link from "next/link";
import type { ReactNode } from "react";
import type { Copy } from "@/shared/i18n/ru";
import type { Locale } from "@/shared/lib/locale";
import { withLang } from "@/shared/lib/locale";
import { AcidIntro } from "@/shared/ui/acid-intro";

const BG_VIDEO = "UBS4Gi1y_nc";

export function Shell({
  locale,
  copy,
  path,
  children,
}: {
  locale: Locale;
  copy: Copy;
  path: string;
  children: ReactNode;
}) {
  const links = [
    { href: "/", label: copy.nav.home },
    { href: "/clips", label: copy.nav.clips },
    { href: "/music", label: copy.nav.music },
  ];

  return (
    <div className="acid-shell">
      <AcidIntro brand={copy.brand} />
      <div className="acid-bg" aria-hidden>
        <iframe
          src={`https://www.youtube.com/embed/${BG_VIDEO}?autoplay=1&mute=1&controls=0&loop=1&playlist=${BG_VIDEO}&modestbranding=1&playsinline=1&rel=0`}
          title=""
          allow="autoplay; encrypted-media"
        />
      </div>
      <div className="acid-veil" aria-hidden />
      <div className="acid-noise" aria-hidden />

      <header className="acid-nav">
        <Link href={withLang("/", locale)} className="acid-brand">
          {copy.brand}
        </Link>
        <nav className="acid-links" aria-label="main">
          {links.map((item) => (
            <Link
              key={item.href}
              href={withLang(item.href, locale)}
              aria-current={path === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="acid-lang">
          <Link href={path} aria-current={locale === "ru" ? "true" : undefined}>
            RU
          </Link>
          <Link
            href={withLang(path, "en")}
            aria-current={locale === "en" ? "true" : undefined}
          >
            EN
          </Link>
        </div>
      </header>

      <main className="acid-main">{children}</main>
    </div>
  );
}
