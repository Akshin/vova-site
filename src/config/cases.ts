/**
 * Кейсы. Каждый кейс получает страницы /work/<slug>/ и /en/work/<slug>/ (пребилдятся).
 * Языкозависимые поля задаются как { ru, en }.
 * TODO: заменить демо-кейс реальными.
 */
import type { Localized } from "@/i18n/config";

export type CaseVideo =
  | { type: "youtube"; id: string }
  | { type: "vimeo"; id: string }
  | { type: "file"; src: string; poster?: string };

export type Case = {
  slug: string;
  title: string;
  artist: string;
  year: number;
  roles: Localized<string[]>;
  summary: Localized<string>;
  video?: CaseVideo;
  cover?: string;
};

export const cases: Case[] = [
  {
    slug: "demo-case",
    title: "Demo Case",
    artist: "Artist",
    year: 2026,
    roles: {
      ru: ["Продакшн", "Аранжировка", "Вокальный продакшн"],
      en: ["Production", "Arrangement", "Vocal production"],
    },
    summary: {
      ru: "Плейсхолдер кейса — будет заменён реальным проектом.",
      en: "Placeholder case study — will be replaced with a real project.",
    },
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
