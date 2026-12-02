/**
 * Локали. Русский — основной, живёт в корне (/, /work/ …),
 * английский — под префиксом /en/ (/en/, /en/work/ …).
 */

export const locales = ["ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";

/** Значение на каждом языке. */
export type Localized<T> = Record<Locale, T>;

export const localeInfo: Localized<{ lang: string; ogLocale: string; label: string; name: string }> = {
  ru: { lang: "ru", ogLocale: "ru_RU", label: "RU", name: "Русский" },
  en: { lang: "en", ogLocale: "en_US", label: "EN", name: "English" },
};

/** "/work/" → "/work/" (ru) или "/en/work/" (en). */
export function localizePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  return `/${locale}${path === "/" ? "/" : path}`;
}

/** "/en/work/" → { locale: "en", path: "/work/" }. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  for (const l of locales) {
    if (l === defaultLocale) continue;
    if (pathname === `/${l}` || pathname.startsWith(`/${l}/`)) {
      return { locale: l, path: pathname.slice(l.length + 1) || "/" };
    }
  }
  return { locale: defaultLocale, path: pathname };
}

/** Ссылки на все языковые версии страницы (для hreflang и sitemap). */
export function languageAlternates(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of locales) out[localeInfo[l].lang] = localizePath(l, path);
  out["x-default"] = localizePath(defaultLocale, path);
  return out;
}
