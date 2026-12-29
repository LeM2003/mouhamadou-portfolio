import type { Identite } from "./seo-identite";

/**
 * Source unique de l'identité publique — lue par le JSON-LD, le sitemap,
 * robots.txt et les métadonnées.
 *
 * Passage à un domaine personnel (ex. mouhamadoudiouf.com) : changer SITE_URL
 * ici, rien d'autre. Penser ensuite à la Search Console (nouvelle propriété)
 * et à une redirection 308 depuis l'ancienne URL vercel.app.
 */
export const SITE_URL = "https://mouhamadou-portfolio.vercel.app";

/** Profil Diouf Builds : lien visible, vidéos de l'accueil et `sameAs` partent d'ici. */
export const TIKTOK = "https://www.tiktok.com/@mouha.m.10";
export const X = "https://x.com/dioufbuilds";

/**
 * Pourquoi c'est important : sur « Mouhamadou Diouf », Google mélange
 * plusieurs homonymes. `sameAs` lui dit quels profils sont les MIENS, et
 * `@id` (SITE_URL/#person) donne un identifiant stable que d'autres sites
 * (liggeyo.com via `founder`) pourront citer pour relier les entités.
 *
 * Règle : uniquement des faits vérifiables et des liens publics qui
 * répondent (pas d'URL protégée par la connexion Vercel).
 */
export const identite: Identite = {
  name: "Mouhamadou Diouf",
  alternateName: ["Diouf Builds", "LeM"],
  url: SITE_URL,
  jobTitle: "Développeur web et IA",
  description:
    "Développeur web et IA à Dakar : je conçois et livre des produits web et IA — sites web et applications, tableaux de bord et automatisations IA pour entrepreneurs et PME. Créateur de Liggeyo Campus (Liggeyo Groupe).",
  email: "Mouhamadoud_Diouf@proton.me",
  // Photo carrée 600 px (public/). Google l’utilise pour le panneau de résultats.
  image: `${SITE_URL}/mouhamadou-diouf.jpg`,
  sameAs: [
    "https://www.linkedin.com/in/mouhamadoudiouf/",
    "https://github.com/LeM2003",
    TIKTOK,
    X,
    // URL de production publique — l'alias *-lem2003s-projects.vercel.app
    // est derrière la protection Vercel (redirige vers la page de connexion).
    "https://mouhamadou-cv.vercel.app",
  ],
  worksFor: [{ name: "Auryntix", url: "https://auryntix.com" }],
  alumniOf: [
    { name: "BEM Dakar" },
    // Master Data Science & IA (2025–2027) — relie le site aux posts UMEF
    // qui mentionnent déjà « Mouhamadou Diouf » comme mentor du bootcamp.
    { name: "SWISS UMEF University - Campus Dakar" },
  ],
  knowsAbout: [
    "Next.js",
    "TypeScript",
    "Supabase",
    "Power BI",
    "Data Science",
    "RAG",
    "Automatisation IA",
  ],
  address: { locality: "Dakar", country: "SN" },
};
