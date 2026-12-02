import { Playfair } from "next/font/google";

/**
 * Шрифт манифеста на первом экране. Playfair (variable) на opsz 1200 + wdth 87.5 —
 * узкий контрастный дисплейный serif с кириллицей, бесплатная замена
 * Roslindale Display Condensed (DJR, платная лицензия).
 * Скачивается при сборке и отдаётся с нашего домена.
 * Остальной сайт — системный San Francisco (--font-sans в globals.css).
 */
export const hero = Playfair({
  variable: "--font-hero",
  subsets: ["latin", "cyrillic"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

export const fontVars = hero.variable;
