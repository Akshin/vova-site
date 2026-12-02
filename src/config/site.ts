/**
 * Данные бренда, не зависящие от языка.
 * Тексты, описания и keywords на каждом языке — в src/i18n/dictionaries.ts.
 * TODO: заменить плейсхолдеры (домен, полное имя, соцсети, город) на реальные данные.
 */

export const site = {
  // Боевой домен. Можно переопределить через NEXT_PUBLIC_SITE_URL при сборке.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://vova.example").replace(/\/$/, ""),

  name: "Vova", // TODO: имя / сценический псевдоним
  fullName: "Vova", // TODO: имя и фамилия для schema.org

  // TODO: реальные ссылки. Пустые значения не попадают в разметку.
  email: "",
  social: {
    instagram: "",
    youtube: "",
    telegram: "",
    spotify: "",
    soundcloud: "",
    tiktok: "",
  } as Record<string, string>,

  // Город / регион для локального SEO (schema.org address). TODO.
  address: {
    locality: "",
    country: "",
  },

  themeColor: "#0c0c0b",

  // Видео-презентация на первом экране. TODO: заменить заглушку реальным шоурилом
  // (mp4 H.264, 1920×1080, без звука или со звуком — тогда добавить кнопку звука).
  showreel: {
    src: "/video/showreel-placeholder.mp4",
    poster: "/video/showreel-placeholder.jpg",
  },
} as const;

export const sameAs = Object.values(site.social).filter(Boolean);

export const absoluteUrl = (path = "/") => new URL(path, site.url + "/").toString();
