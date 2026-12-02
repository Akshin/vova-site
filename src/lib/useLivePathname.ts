"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

/**
 * Текущий путь с учётом ручных pushState/replaceState одностраничника
 * (usePathname из Next их не видит). ScrollSync и NavLink после смены
 * адреса вызывают notifyPathChange().
 */
const EVENT = "onepage:pathchange";

export const notifyPathChange = () => window.dispatchEvent(new Event(EVENT));

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("popstate", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("popstate", cb);
  };
}

export function useLivePathname(): string {
  const routerPath = usePathname() ?? "/";
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => routerPath,
  );
}
