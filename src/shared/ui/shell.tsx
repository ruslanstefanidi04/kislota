import Link from "next/link";
import type { ReactNode } from "react";
import type { Copy } from "@/shared/i18n/ru";
import type { Locale } from "@/shared/lib/locale";
import { withLang } from "@/shared/lib/locale";
import { AcidIntro } from "@/shared/ui/acid-intro";
import { BgVideo } from "@/shared/ui/bg-video";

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
      <BgVideo />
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
