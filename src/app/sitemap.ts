import type { MetadataRoute } from "next";
import { sections } from "@/config/sections";
import { cases } from "@/config/cases";
import { absoluteUrl } from "@/config/site";
import { languageAlternates, locales, localizePath } from "@/i18n/config";

export const dynamic = "force-static";

/** Каждая страница — на каждом языке, с hreflang-ссылками на остальные версии. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    ...sections.map((s) => ({ path: s.path, priority: s.priority, changeFrequency: "monthly" as const })),
    ...cases.map((c) => ({ path: `/work/${c.slug}/`, priority: 0.6, changeFrequency: "yearly" as const })),
  ];

  return pages.flatMap(({ path, priority, changeFrequency }) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([lang, p]) => [lang, absoluteUrl(p)]),
    );
    return locales.map((locale) => ({
      url: absoluteUrl(localizePath(locale, path)),
      lastModified: now,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });
}
