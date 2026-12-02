import { ImageResponse } from "next/og";
import { site } from "@/config/site";

// Route handler, пребилдится в статический файл out/og.png (подключён в src/lib/seo.ts).
// TODO: заменить на брендовую картинку — удалить эту папку и положить public/og.png 1200×630.
export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0c0c0b",
          color: "#ebe7df",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, letterSpacing: 4 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#ff4a1c" }} />
          REC
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 180, fontWeight: 700, letterSpacing: -6, lineHeight: 1 }}>
            {site.name.toUpperCase()}
          </div>
          <div style={{ fontSize: 40, letterSpacing: 6, marginTop: 24, opacity: 0.7 }}>
            MUSIC CREATOR / PRODUCER
          </div>
        </div>
      </div>
    ),
    size,
  );
}
