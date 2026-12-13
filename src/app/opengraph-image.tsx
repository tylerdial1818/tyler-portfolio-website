import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Tyler Dial - Data Scientist & AI / ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card, rendered at build time in the site's own typeface. */
export default async function OpengraphImage() {
  const font = await readFile(
    path.join(process.cwd(), "public/fonts/PPNeueMontreal-Medium.otf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          background: "#ffffff",
          color: "#000000",
          display: "flex",
          flexDirection: "column",
          fontFamily: "Neue Montreal",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px 80px",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
          <div style={{ background: "#1f3bff", borderRadius: 999, height: 14, width: 14 }} />
          Data Scientist &amp; AI / ML Engineer
        </div>
        <div style={{ fontSize: 168, letterSpacing: -4, lineHeight: 1 }}>Tyler Dial.</div>
        <div style={{ color: "#6b6b6b", fontSize: 30 }}>tylerdial.dev</div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Neue Montreal", data: font, weight: 500, style: "normal" }],
    }
  );
}
