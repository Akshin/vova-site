// Общая 404 для всего сайта (у RU и EN разные корневые layout,
// поэтому обычный not-found.tsx тут не подходит). Попадает в out/404.html.
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Winnerstorm",
};

export default function GlobalNotFound() {
  return (
    <html lang="ru">
      <body>
        <main className="not-found">
          <h1>404</h1>
          <p>Страница не найдена · Page not found</p>
          <p className="not-found__links">
            <Link href="/">На главную</Link>
            <Link href="/en/" hrefLang="en" lang="en">
              Home
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
