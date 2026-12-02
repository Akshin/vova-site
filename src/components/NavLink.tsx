"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { notifyPathChange, useLivePathname } from "@/lib/useLivePathname";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  sectionId: string;
};

/**
 * Ссылка на секцию одностраничника.
 * - Если секция есть на текущей странице — плавный скролл + обновление URL без перезагрузки.
 * - Иначе (например, со страницы кейса) — обычный переход по роуту.
 * Без JS это просто <a href> — краулеры видят все роуты.
 */
export function NavLink({ href, sectionId, onClick, children, ...rest }: Props) {
  const pathname = useLivePathname();
  const router = useRouter();
  const active = pathname === href;

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();

    const target = document.querySelector<HTMLElement>(`[data-section="${sectionId}"]`);
    if (!target) {
      router.push(href);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    window.history.pushState(null, "", href);
    notifyPathChange();
  };

  return (
    <a href={href} onClick={handleClick} aria-current={active ? "page" : undefined} {...rest}>
      {children}
    </a>
  );
}
