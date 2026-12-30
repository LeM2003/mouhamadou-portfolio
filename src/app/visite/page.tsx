import type { Metadata } from "next";
import { Visite } from "@/components/visite/Visite";
import "./visite.css";

const titre = "Visite 3D — Mouhamadou Diouf, Diouf Builds";
const description =
  "Frappez à la porte : la visite en 3D de Diouf Builds. Liggeyo Campus, NDIMBEUL, mes vidéos et mon parcours de développeur web et IA à Dakar.";

export const metadata: Metadata = {
  title: titre,
  description,
  alternates: { canonical: "/visite" },
  openGraph: { title: titre, description, url: "/visite", siteName: "Mouhamadou Diouf · Diouf Builds", locale: "fr_FR", type: "website", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: titre, description, images: ["/opengraph-image"] },
};

export default function VisitePage() {
  return (
    <main>
      <noscript>
        <p style={{ position: "relative", zIndex: 10, padding: "40px 20px" }}>
          La visite a besoin de JavaScript. <a href="/">La version rapide</a> montre tout le contenu.
        </p>
      </noscript>
      <Visite />
    </main>
  );
}
