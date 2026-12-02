"use client";

import dynamic from "next/dynamic";
import { useEffect, useSyncExternalStore } from "react";

// three.js тяжёлый — грузим отдельным чанком и только в браузере.
const BlobCursor = dynamic(() => import("./bits/BlobCursor"), { ssr: false });

// Курсор нужен только там, где есть мышь / трекпад (не на телефонах и планшетах).
const QUERY = "(hover: hover) and (pointer: fine)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const hasMouse = () => window.matchMedia(QUERY).matches;

/**
 * Кастомный курсор на весь сайт — React Bits Blob Cursor (жидкий хром).
 * Настройки — из демо reactbits.dev. Системный курсор прячется классом .blob-cursor-on на <html>.
 */
export function SiteCursor() {
  const enabled = useSyncExternalStore(subscribe, hasMouse, () => false);

  useEffect(() => {
    document.documentElement.classList.toggle("blob-cursor-on", enabled);
    return () => document.documentElement.classList.remove("blob-cursor-on");
  }, [enabled]);

  if (!enabled) return null;

  return (
    <BlobCursor
      className="site-cursor"
      material="chrome"
      color="#2b2c3a"
      blend="normal"
      size={64}
      morph={0}
      morphSpeed={1}
      depth={0.3}
      trail={10}
      lag={0.55}
      goo={0}
      stretch={0.6}
      wobble={1}
      drip={0}
      shine={1}
      splash
      splashCount={23}
      splashSpeed={0.5}
      splashSize={0.5}
      splashGravity={0}
      regrow={0.5}
      shadow={false}
      hideCursor
    />
  );
}
