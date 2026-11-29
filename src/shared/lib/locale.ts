import { en } from "@/shared/i18n/en";
import { ru, type Copy } from "@/shared/i18n/ru";

export type Locale = "ru" | "en";

export function getLocale(searchParams?: { lang?: string }): Locale {
  return searchParams?.lang === "en" ? "en" : "ru";
}

export function getCopy(locale: Locale): Copy {
  return locale === "en" ? en : ru;
}

export function withLang(path: string, locale: Locale) {
  if (locale === "ru") return path;
  const join = path.includes("?") ? "&" : "?";
  return `${path}${join}lang=en`;
}
