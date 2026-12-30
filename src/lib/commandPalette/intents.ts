/**
 * Registre des "intents" du portfolio.
 *
 * Pattern : le visiteur tape une intention en langage naturel
 * ("dev react avec stripe", "contact", "ia/llm", "freelance Dakar"...)
 * et la Command Palette identifie l'intent matché → met en avant les
 * projets / actions pertinents + génère un paragraphe contextuel.
 *
 * Version 1 (ici) : matching DÉTERMINISTE par mots-clés.
 * Version 2 (plus tard) : embeddings + cosine similarity via Groq.
 *
 * Pas besoin d'un LLM pour démarrer : les 8 intents ci-dessous
 * couvrent ~90% des intentions réelles des visiteurs d'un portfolio
 * de creative dev.
 */

export type ProjectSlug =
  | "liggeyo"
  | "olele-systems"
  | "personal-os-v2"
  | "muslim-app"
  | "import-manager-sn";

export type Action =
  | { kind: "project"; slug: ProjectSlug }
  | { kind: "external"; url: string; label: string }
  | { kind: "route"; path: string; label: string };

export type Intent = {
  /** Identifiant unique pour debug */
  id: string;
  /** Mots-clés à matcher (lowercase) — au moins UN doit être présent dans la query */
  keywords: string[];
  /** Catégorie pour l'UI */
  category: "tech" | "product" | "contact" | "about" | "freelance" | "collaboration";
  /** Actions à mettre en avant quand l'intent est matché */
  actions: Action[];
  /** Génère une réponse éditoriale contextuelle */
  response: (query: string) => string;
};

export const intents: Intent[] = [
  {
    id: "react-nextjs",
    keywords: ["react", "next", "nextjs", "next.js", "ssr", "rsc", "frontend", "front-end", "front"],
    category: "tech",
    actions: [
      { kind: "project", slug: "liggeyo" },
      { kind: "project", slug: "personal-os-v2" },
    ],
    response: () =>
      "Liggeyo Campus et mon portfolio sont construits avec Next.js 16 et React.",
  },
  {
    id: "supabase-db",
    keywords: ["supabase", "postgres", "postgresql", "db", "database", "sql", "rls", "backend"],
    category: "tech",
    actions: [
      { kind: "project", slug: "liggeyo" },
      { kind: "project", slug: "personal-os-v2" },
    ],
    response: () =>
      "Supabase + Postgres RLS comme backend par défaut. Liggeyo : JWT custom, validation Zod, RLS Postgres. Personal OS V2 (en pause) passe de localStorage à Supabase.",
  },
  {
    id: "ai-llm",
    keywords: ["ai", "ia", "llm", "groq", "openai", "anthropic", "claude", "rag", "embedding", "ml", "machine learning"],
    category: "tech",
    actions: [
      { kind: "route", path: "/lab/rag", label: "RAG Playground · démo visuelle interactive" },
      { kind: "project", slug: "personal-os-v2" },
      { kind: "external", url: "https://github.com/LeM2003", label: "Voir tous les projets IA sur GitHub" },
    ],
    response: () =>
      "Personal OS V2 (en pause) intègre un assistant IA via Groq. Master Data Science et IA en cours à Dakar. Pour moi l’IA est une décision de conception, pas un ajout publicitaire.",
  },
  {
    id: "rag-explained",
    keywords: ["rag", "retrieval", "augmented", "playground", "lab", "demo", "interactive"],
    category: "tech",
    actions: [
      { kind: "route", path: "/lab/rag", label: "RAG Playground · visualise chunking + embeddings + retrieval" },
    ],
    response: () =>
      "Le RAG n'est pas magique. Va voir le playground visuel : tape une phrase, observe le chunking, la projection 2D des embeddings, et le retrieval des k voisins les plus proches.",
  },
  {
    id: "freelance-hire",
    keywords: ["freelance", "hire", "embauche", "mission", "contrat", "consultant", "consulting", "budget", "tarif", "devis"],
    category: "freelance",
    actions: [
      { kind: "external", url: "https://wa.me/221783019983", label: "WhatsApp direct (+221 78 301 99 83)" },
      { kind: "external", url: "mailto:Mouhamadoud_Diouf@proton.me", label: "Email pro" },
      { kind: "route", path: "/card", label: "Carte de visite digitale" },
    ],
    response: () =>
      "Disponible en freelance pour : sites/e-commerce/SaaS · intégration IA (LLM, RAG, chatbots) · audit produit. Fuseau de Dakar (GMT+0), pratique avec l’Europe.",
  },
  {
    id: "collaboration-cdi",
    keywords: [
      "cdi",
      "collaboration",
      "long terme",
      "équipe",
      "recrutement",
      "recruteur",
      "rejoindre",
      "salarié",
      "embaucher",
      "poste",
      "full-time",
    ],
    category: "collaboration",
    actions: [
      { kind: "route", path: "/collaboration", label: "Page collaboration / CV" },
      { kind: "external", url: "https://www.linkedin.com/in/mouhamadoudiouf", label: "LinkedIn" },
    ],
    response: () =>
      "Ouvert à une collaboration long terme / CDI remote. Page collaboration avec parcours, stack et projets clés — pensée pour les recruteurs et équipes tech.",
  },
  {
    id: "contact-talk",
    keywords: ["contact", "écrire", "discuter", "parler", "talk", "message", "joindre"],
    category: "contact",
    actions: [
      { kind: "route", path: "/card", label: "Carte de visite complète" },
      { kind: "external", url: "mailto:Mouhamadoud_Diouf@proton.me", label: "Mouhamadoud_Diouf@proton.me" },
      { kind: "external", url: "https://www.linkedin.com/in/mouhamadoudiouf", label: "LinkedIn" },
    ],
    response: () =>
      "Email Proton, LinkedIn, WhatsApp direct — tous les canaux sont sur la carte digitale. Réponse sous 24h.",
  },
  {
    id: "open-source",
    keywords: ["open source", "opensource", "github", "code", "repo", "contribution"],
    category: "product",
    actions: [
      { kind: "project", slug: "muslim-app" },
      { kind: "project", slug: "import-manager-sn" },
      { kind: "external", url: "https://github.com/LeM2003", label: "GitHub @LeM2003" },
    ],
    response: () =>
      "MuslimApp : Coran, invocations et dhikr, gratuit. ImportManager SN : coût d’un import et suivi du stock. Code ouvert sur github.com/LeM2003.",
  },
  {
    id: "cv",
    keywords: ["cv", "curriculum", "diplome", "diplôme", "études", "etudes"],
    category: "about",
    actions: [
      { kind: "external", url: "/CV-Mouhamadou-Diouf.pdf", label: "Mon CV (PDF)" },
      { kind: "route", path: "/collaboration", label: "Parcours complet" },
    ],
    response: () => "Mon parcours, mes études et mes outils, en une page et en PDF.",
  },
  {
    id: "import",
    keywords: ["import", "douane", "transitaire", "stock", "chine", "calcul"],
    category: "product",
    actions: [
      { kind: "route", path: "/#essayer", label: "Calculer un import sur l’accueil" },
      { kind: "project", slug: "import-manager-sn" },
    ],
    response: () => "Le vrai coût d’un import vers le Sénégal, puis le suivi du stock.",
  },
  {
    id: "videos",
    keywords: ["video", "vidéo", "tiktok", "diouf builds"],
    category: "about",
    actions: [
      { kind: "route", path: "/#videos", label: "Diouf Builds, en vidéo" },
      { kind: "route", path: "/visite", label: "Visite 3D" },
    ],
    response: () => "Diouf Builds : un outil, une histoire, jusqu’à ce que ce soit clair.",
  },
  {
    id: "about-bio",
    keywords: ["about", "qui", "bio", "presentation", "présentation", "parcours", "story"],
    category: "about",
    actions: [
      { kind: "route", path: "/now", label: "Ce que je construis maintenant" },
      { kind: "route", path: "/card", label: "Carte de visite" },
    ],
    response: () =>
      "Développeur web et IA à Dakar. Master Data Science / IA en cours à UMEF. Je conçois des produits où l'IA est une décision d'architecture, pas un add-on marketing.",
  },
  {
    id: "ecommerce-shopify",
    keywords: ["e-commerce", "ecommerce", "shopify", "stripe", "wave", "paiement", "boutique", "vente"],
    category: "tech",
    actions: [
      { kind: "project", slug: "liggeyo" },
      { kind: "project", slug: "import-manager-sn" },
    ],
    response: () =>
      "Paiement adapté au Sénégal : Wave et Orange Money. Sur Liggeyo, l’élève envoie sa référence, le formateur vérifie puis ouvre le cours.",
  },
];

/**
 * Scoring : combien de mots-clés de l'intent matchent la query ?
 * Plus simple, plus robuste que TF-IDF pour ce cas (≈10 intents).
 */
export function scoreIntent(intent: Intent, query: string): number {
  const q = query.toLowerCase().trim();
  if (q.length < 2) return 0;
  return intent.keywords.reduce((score, kw) => {
    return q.includes(kw) ? score + 1 : score;
  }, 0);
}

/** Retourne les N meilleurs intents pour une query donnée. */
export function matchIntents(query: string, limit = 3): Intent[] {
  return intents
    .map((intent) => ({ intent, score: scoreIntent(intent, query) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.intent);
}

/** Métadonnées des projets pour l'affichage rapide */
export const projectMeta: Record<
  ProjectSlug,
  { name: string; tag: string; cursorText: string; href: string }
> = {
  liggeyo: {
    name: "Liggeyo Campus",
    tag: "SaaS de formation",
    cursorText: "Supabase RLS · JWT",
    href: "https://www.liggeyo.com/",
  },
  "olele-systems": {
    name: "Olèle Systems",
    tag: "Site vitrine · Collaboration",
    cursorText: "Site vitrine",
    href: "https://olelesystems.com/",
  },
  "personal-os-v2": {
    name: "Personal OS V2",
    tag: "Dashboard de vie",
    cursorText: "En pause",
    href: "https://github.com/LeM2003/personal-os-v2",
  },
  "muslim-app": {
    name: "MuslimApp",
    tag: "Application communautaire",
    cursorText: "PWA · gratuit",
    href: "https://github.com/LeM2003/MuslimApp",
  },
  "import-manager-sn": {
    name: "ImportManager SN",
    tag: "Gestion d'import",
    cursorText: "Multi-currency · JS",
    href: "https://github.com/LeM2003/importmanager-sn",
  },
};
