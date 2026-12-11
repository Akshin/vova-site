/**
 * Кейсы. Каждый кейс получает страницы /work/<slug>/ и /en/work/<slug>/ (пребилдятся).
 * Языкозависимые поля задаются как { ru, en }.
 * `audio` — путь от public/; без него плеер пишет «Audio coming soon».
 * TODO: год, роли и описания.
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
  year?: number;
  roles?: Localized<string[]>;
  summary: Localized<string>;
  video?: CaseVideo;
  cover?: string;
  audio?: string;
};

export const cases: Case[] = [
  {
    slug: "maraa-jc",
    title: "J.C",
    artist: "maraa",
    summary: { ru: "maraa — «J.C». Послушать трек.", en: "maraa — “J.C”. Listen to the track." },
    audio: "/audio/maraa-jc-harder.mp3",
  },
  {
    slug: "hyde-kawin-cage-of-my-mind",
    title: "Cage of My Mind",
    artist: "Hyde Kawin",
    summary: {
      ru: "Hyde Kawin — «Cage of My Mind». Послушать трек.",
      en: "Hyde Kawin — “Cage of My Mind”. Listen to the track.",
    },
    audio: "/audio/hyde-kawin-cage-of-my-mind.mp3",
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
