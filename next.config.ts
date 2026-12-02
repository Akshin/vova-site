import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Статический экспорт: каждый роут пребилдится в HTML на этапе `next build`,
  // результат — папка `out/`, сервер не нужен.
  output: "export",
  // /work -> /work/index.html — дружит с любым статическим хостингом (nginx, S3, Dokploy static).
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // В ~/Documents лежит посторонний package-lock.json — фиксируем корень проекта.
  turbopack: { root: __dirname },
  // Общая 404 при нескольких корневых layout (RU / EN) — app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  reactStrictMode: true,
};

export default nextConfig;
