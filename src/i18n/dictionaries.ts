import type { SectionId } from "@/config/sections";
import type { Locale, Localized } from "./config";

type SectionText = {
  /** Подпись в навигации */
  label: string;
  /** Заголовок секции (на её собственном роуте становится <h1>) */
  heading: string;
  /** <title> роута, без суффикса бренда */
  title: string;
  description: string;
  /** Добавляются к site.keywords */
  keywords: string[];
};

/** Строка манифеста: обычный текст (контур) и акцентные слова (заливка). */
export type HeroLine = (string | { accent: string })[];

export type Dictionary = {
  hero: {
    /** Манифест первого экрана, построчно */
    lines: HeroLine[];
    scrollHint: string;
    videoLabel: string;
  };
  site: {
    tagline: string;
    jobTitle: string;
    description: string;
    /** Базовые keywords для всех страниц этого языка */
    keywords: string[];
    /** Названия услуг для schema.org */
    services: string[];
  };
  sections: Record<SectionId, SectionText>;
  ui: {
    skipLink: string;
    mainNav: string;
    toHome: string;
    switchLanguage: string;
    breadcrumbHome: string;
    breadcrumbWork: string;
    play: string;
    pause: string;
    audioSoon: string;
    seek: string;
  };
};

const ru: Dictionary = {
  hero: {
    lines: [
      ["Ало петухи."],
      ["Пацаны"],
      ["дороже баб"],
    ],
    scrollHint: "Листайте вниз",
    videoLabel: "Видео-презентация Vova",
  },
  site: {
    tagline: "Music Creator / Producer",
    jobTitle: "Музыкальный продюсер",
    description:
      "Vova — music creator и музыкальный продюсер. Продакшн треков под ключ, аранжировка, написание песен, запись и продюсирование вокала, уроки вокала. Кейсы и видео.",
    keywords: [
      "music producer",
      "music creator",
      "музыкальный продюсер",
      "саунд-продюсер",
      "продюсер музыки",
      "продакшн трека",
      "создание музыки на заказ",
      "аранжировка",
      "написание песен",
      "запись вокала",
      "продюсирование вокала",
      "педагог по вокалу",
      "уроки вокала",
    ],
    services: [
      "Продакшн трека под ключ",
      "Аранжировка",
      "Написание песен",
      "Запись и продюсирование вокала",
      "Уроки вокала",
    ],
  },
  sections: {
    home: {
      label: "Intro",
      heading: "Vova — Music Creator / Producer",
      title: "Vova — Music Creator / Producer",
      description:
        "Vova — music creator и музыкальный продюсер. Продакшн, аранжировка, songwriting, вокал. Кейсы, видео и контакты.",
      keywords: [],
    },
    work: {
      label: "Кейсы",
      heading: "Кейсы",
      title: "Кейсы и работы",
      description:
        "Избранные проекты: продакшн треков, аранжировки, вокальный продакшн. Разбор каждого кейса с видео.",
      keywords: ["портфолио продюсера", "кейсы", "продакшн под ключ"],
    },
    video: {
      label: "Видео",
      heading: "Видео",
      title: "Видео",
      description: "Видео из студии: процесс создания треков, разборы продакшна, вокальные сессии.",
      keywords: ["студия звукозаписи видео", "разбор продакшна", "making of"],
    },
    services: {
      label: "Услуги",
      heading: "Услуги",
      title: "Услуги: продакшн, аранжировка, вокал",
      description:
        "Продакшн трека под ключ, аранжировка, написание песен, запись и продюсирование вокала, уроки вокала онлайн и офлайн.",
      keywords: [
        "заказать трек",
        "заказать аранжировку",
        "сведение и мастеринг",
        "уроки вокала онлайн",
        "занятия вокалом",
      ],
    },
    about: {
      label: "Обо мне",
      heading: "Обо мне",
      title: "Обо мне",
      description: "Кто такой Vova: продюсер, музыкант, педагог по вокалу. Подход к работе и опыт.",
      keywords: ["продюсер биография", "музыкант", "педагог по вокалу"],
    },
    contact: {
      label: "Контакты",
      heading: "Контакты",
      title: "Контакты",
      description: "Обсудить трек, продакшн или занятия вокалом — напишите напрямую.",
      keywords: ["связаться с продюсером", "заказать продакшн"],
    },
  },
  ui: {
    skipLink: "К содержимому",
    mainNav: "Основная навигация",
    toHome: "На главную",
    switchLanguage: "Switch to English",
    breadcrumbHome: "Главная",
    breadcrumbWork: "Кейсы",
    play: "Слушать",
    pause: "Пауза",
    audioSoon: "Аудио скоро появится",
    seek: "Перемотка",
  },
};

const en: Dictionary = {
  hero: {
    lines: [
      ["A creator of"],
      [{ accent: "sound" }, ". From first"],
      ["note to master,"],
      ["every song"],
      ["becomes a ", { accent: "story" }, "."],
    ],
    scrollHint: "Scroll down",
    videoLabel: "Vova — video presentation",
  },
  site: {
    tagline: "Music Creator / Producer",
    jobTitle: "Music Producer",
    description:
      "Vova is a music creator and producer. End-to-end track production, arrangement, songwriting, vocal recording and production, vocal coaching. Case studies and videos.",
    keywords: [
      "music producer",
      "music creator",
      "record producer",
      "track production",
      "custom music production",
      "music arrangement",
      "songwriting",
      "songwriter",
      "vocal production",
      "vocal recording",
      "vocal coach",
      "singing lessons",
    ],
    services: [
      "End-to-end track production",
      "Arrangement",
      "Songwriting",
      "Vocal recording and production",
      "Vocal coaching",
    ],
  },
  sections: {
    home: {
      label: "Intro",
      heading: "Vova — Music Creator / Producer",
      title: "Vova — Music Creator / Producer",
      description:
        "Vova — music creator and producer. Production, arrangement, songwriting, vocals. Case studies, videos and contacts.",
      keywords: [],
    },
    work: {
      label: "Work",
      heading: "Work",
      title: "Selected Work",
      description:
        "Selected projects: track production, arrangement, vocal production. Every case study comes with video.",
      keywords: ["music production portfolio", "producer portfolio", "case studies"],
    },
    video: {
      label: "Video",
      heading: "Video",
      title: "Video",
      description: "Studio videos: how tracks are made, production breakdowns, vocal sessions.",
      keywords: ["studio session", "production breakdown", "making of"],
    },
    services: {
      label: "Services",
      heading: "Services",
      title: "Services: Production, Arrangement, Vocals",
      description:
        "End-to-end track production, arrangement, songwriting, vocal recording and production, online and in-person vocal coaching.",
      keywords: [
        "hire a music producer",
        "music production services",
        "mixing and mastering",
        "online singing lessons",
        "vocal coaching online",
      ],
    },
    about: {
      label: "About",
      heading: "About",
      title: "About",
      description: "Who is Vova: producer, musician, vocal coach. Approach and experience.",
      keywords: ["music producer bio", "musician", "vocal coach"],
    },
    contact: {
      label: "Contact",
      heading: "Contact",
      title: "Contact",
      description: "Let's talk about your track, production or vocal lessons — get in touch directly.",
      keywords: ["contact music producer", "book a producer"],
    },
  },
  ui: {
    skipLink: "Skip to content",
    mainNav: "Main navigation",
    toHome: "Home",
    switchLanguage: "Перейти на русский",
    breadcrumbHome: "Home",
    breadcrumbWork: "Work",
    play: "Play",
    pause: "Pause",
    audioSoon: "Audio coming soon",
    seek: "Seek",
  },
};

const dictionaries: Localized<Dictionary> = { ru, en };

export const getDictionary = (locale: Locale) => dictionaries[locale];
