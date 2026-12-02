"use client";

import { useEffect } from "react";
import { notifyPathChange } from "@/lib/useLivePathname";

type Route = { id: string; path: string; title: string };

/**
 * Связывает роуты и скролл одностраничника:
 * 1. при заходе на /work/ и т.п. — прокручивает к нужной секции;
 * 2. при скролле — меняет URL и <title> на текущую секцию (replaceState, без перезагрузки);
 * 3. кнопки «назад/вперёд» — возвращают к секции из адреса.
 */
export function ScrollSync({ active, routes }: { active: string; routes: Route[] }) {
  useEffect(() => {
    const byId = new Map(routes.map((r) => [r.id, r]));
    const byPath = new Map(routes.map((r) => [r.path, r]));
    const el = (id: string) => document.querySelector<HTMLElement>(`[data-section="${id}"]`);

    // 1. Начальная прокрутка
    if (active !== "home") el(active)?.scrollIntoView({ block: "start" });

    // 2. Синхронизация адреса со скроллом
    let current = active;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = (entry.target as HTMLElement).dataset.section!;
          if (id === current) continue;
          current = id;
          const route = byId.get(id);
          if (!route) continue;
          if (window.location.pathname !== route.path) {
            window.history.replaceState(window.history.state, "", route.path);
            notifyPathChange();
          }
          document.title = route.title;
        }
      },
      // Секция «активна», когда пересекает горизонтальную линию посередине экрана
      { rootMargin: "-50% 0px -50% 0px" },
    );
    routes.forEach((r) => {
      const node = el(r.id);
      if (node) observer.observe(node);
    });

    // 3. Назад / вперёд
    const onPop = () => {
      const route = byPath.get(window.location.pathname);
      if (route) el(route.id)?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("popstate", onPop);

    return () => {
      observer.disconnect();
      window.removeEventListener("popstate", onPop);
    };
  }, [active, routes]);

  return null;
}
