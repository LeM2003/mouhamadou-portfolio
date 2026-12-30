import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Carte d'aperçu (LinkedIn, WhatsApp, X…) quand on partage le lien du site.
export const alt = "Diouf Builds. Vous avez un besoin. J’en fais une application. Mouhamadou Diouf, développeur web et IA, Dakar.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/mouhamadou-diouf.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#e5a467" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 56px" }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#053d53" }}>Diouf Builds</div>
          <div style={{ display: "flex", fontSize: 60, color: "#0b2028", lineHeight: 1.1, marginTop: 28 }}>
            Vous avez un besoin. J’en fais une application.
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#0b2028", marginTop: 36 }}>Mouhamadou Diouf</div>
          <div style={{ display: "flex", fontSize: 30, color: "#0b2028", marginTop: 6 }}>Développeur web et IA, Dakar</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={460} height={630} style={{ objectFit: "cover" }} alt="" />
      </div>
    ),
    { ...size },
  );
}
