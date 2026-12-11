import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

function font(pkg: string, file: string) {
  return fs.readFileSync(path.join(process.cwd(), "node_modules", pkg, "files", file));
}

/** Shared editorial Open Graph card: ivory paper, serif title, forest rule. */
export function ogImage({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  const serif = font("@fontsource/newsreader", "newsreader-latin-400-normal.woff");
  const mono = font("@fontsource/ibm-plex-mono", "ibm-plex-mono-latin-500-normal.woff");
  const size = title.length > 80 ? 56 : title.length > 50 ? 66 : 78;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f7f3ea",
          padding: "72px 80px",
          color: "#23251f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "Mono", fontSize: 22, letterSpacing: 3, textTransform: "uppercase", color: "#1f3d2b" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#1f3d2b" }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", fontFamily: "Serif", fontSize: size, lineHeight: 1.08, letterSpacing: -1, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px solid #23251f", paddingTop: 24, fontFamily: "Mono", fontSize: 20, color: "#5e625a" }}>
          <span>Vishvanath Naik</span>
          <span>{footer ?? "vishvanathnaik.com"}</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Serif", data: serif, weight: 400, style: "normal" },
        { name: "Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
