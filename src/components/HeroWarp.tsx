"use client";

import { useCallback, useMemo } from "react";
import type { HeroLine } from "@/i18n/dictionaries";
import WarpText, { type WarpSegment } from "./bits/WarpText";

/**
 * Манифест первого экрана в WebGL (React Bits Warp Text): появление через «варп»,
 * линза под курсором, рябь по клику. Шрифт — Playfair, узкий (wdth 87.5), заглавные.
 * Настройки эффекта — из демо reactbits.dev, кроме pointerStrength (линза под курсором ослаблена)
 * и fontSize / высоты (адаптивные). Появление (intro, refraction, chromatic) — как в демо.
 *
 * HTML-версия манифеста (.hero__manifesto) остаётся в разметке для SEO и скринридеров;
 * когда WebGL отрисовал текст, секция получает класс .hero--warp и HTML-текст становится прозрачным.
 * Без JS / без WebGL виден HTML-текст.
 */
export function HeroWarp({ lines, locale }: { lines: HeroLine[]; locale: string }) {
  const segments = useMemo<WarpSegment[][]>(
    () =>
      lines.map((line) =>
        line.map((part) =>
          typeof part === "string"
            ? { text: part.toLocaleUpperCase(locale) }
            : { text: part.accent.toLocaleUpperCase(locale), accent: true },
        ),
      ),
    [lines, locale],
  );

  const plain = useMemo(
    () => segments.map((line) => line.map((s) => s.text).join("")).join("\n"),
    [segments],
  );

  const onReady = useCallback(() => {
    document.querySelector(".hero")?.classList.add("hero--warp");
  }, []);

  return (
    <WarpText
      className="hero__warp"
      text={plain}
      lines={segments}
      ariaHidden
      fallback={false}
      onReady={onReady}
      // Эффект — как в демо
      warpStrength={0.08}
      warpScale={1.7}
      speed={0.55}
      lens="bulge"
      pointerInfluence={0.42}
      pointerStrength={0.1} /* искажение под курсором — минимальное (в демо 0.38) */
      refraction={0.018}
      chromatic={0.35}
      idleDrift={0.2}
      ripple
      clickRipple
      intro
      // Типографика — Playfair, как у HTML-версии; размер из CSS (--hero-size)
      color="var(--hero-ink)"
      fontFamily="var(--font-hero), Georgia, serif"
      fontSize="var(--hero-size)"
      fontWeight={500}
      fontStretch="semi-condensed"
      letterSpacing="-0.03em"
      lineHeight={0.88}
    />
  );
}
