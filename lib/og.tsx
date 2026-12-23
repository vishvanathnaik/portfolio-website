import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

function font(pkg: string, file: string) {
  return fs.readFileSync(path.join(process.cwd(), "node_modules", pkg, "files", file));
}

/** Shared editorial Open Graph card: forest ground, Archivo title, amber marker. */
export function ogImage({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  const bold = font("@fontsource/archivo", "archivo-latin-700-normal.woff");
  const regular = font("@fontsource/archivo", "archivo-latin-400-normal.woff");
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
          background: "#0f4a35",
          fontFamily: "Archivo",
          padding: "72px 80px",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#d3e3d9" }}>
          <div style={{ width: 18, height: 18, borderRadius: 3, background: "#ffb727" }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", fontWeight: 700, fontSize: size, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px solid #7f9a8b", paddingTop: 24, fontSize: 26, color: "#d3e3d9" }}>
          <span>Vishvanath Naik</span>
          <span>{footer ?? "vishvanathnaik.com"}</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Archivo", data: bold, weight: 700, style: "normal" },
        { name: "Archivo", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
