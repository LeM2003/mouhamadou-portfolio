/**
 * Source de vérité unique pour les projets affichés sur le portfolio.
 *
 * - Home page (`src/app/page.tsx`) : grille des cards
 * - Page détail (`src/app/projects/[slug]/page.tsx`) : étude de cas
 * - Command palette (`src/lib/commandPalette/intents.ts`) : metadata
 *
 * Pour ajouter un projet : créer une nouvelle entrée dans `projects` —
 * la route `/projects/[slug]` se génère automatiquement.
 */

export type ProjectSlug =
  | "olele-systems"
  | "personal-os-v2"
  | "muslim-app"
  | "import-manager-sn"
  | "auryntix"
  | "liggeyo"
  | "daba-email-assistant"
  | "ndimbeul"
  | "mce-senegal";

export type Project = {
  slug: ProjectSlug;
  num: string;
  name: string;
  tag: string;
  year: string;
  status: "production" | "active" | "open-source" | "archived" | "paused";
  /** Affiché sur la card home */
  context: string;
  /** Affiché sur la card home : la décision d'archi clé */
  decision: string;
  /** Affiché par le curseur sémantique au hover */
  cursorText: string;
  /** Stack affichée sur la card (max 3 tags) */
  stack: string[];
  /** Pour le tunnel GitHub depuis l'étude de cas */
  repoUrl: string | null; // null si privé
  /** URL live du produit si dispo */
  liveUrl: string | null;
  /** Étude de cas enrichie */
  caseStudy: {
    /** Problème résolu, en 2-3 lignes */
    problem: string;
    /** Solution mise en place, architecture en prose */
    solution: string;
    /** Stack complète technique */
    fullStack: string[];
    /** Décisions clés justifiées */
    keyDecisions: Array<{ title: string; rationale: string }>;
    /** Métriques mesurables (si dispo) */
    metrics: Array<{ label: string; value: string }>;
    /** Apprentissages personnels */
    learnings: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "liggeyo",
    num: "01",
    name: "Liggeyo Campus",
    tag: "SaaS de formation · par Liggeyo Groupe",
    year: "2025 – 2026",
    status: "production",
    context: "Plateforme pour lancer et gérer un espace de formation en ligne — école partenaire fondatrice : Olèle Systems (olelesystems.company)",
    decision: "Expérience simple, paiements adaptés et déploiement rapide pour les formateurs",
    cursorText: "Marque blanche · Mobile Money",
    stack: ["Next.js 16", "Supabase", "Vercel"],
    repoUrl: null,
    liveUrl: "https://www.liggeyo.com/",
    caseStudy: {
      problem:
        "Les formateurs et créateurs de contenu francophones qui veulent vendre des formations en ligne dépendent de plateformes américaines (Kajabi, Teachable) facturées en dollars, avec leur branding imposé et des moyens de paiement inadaptés au marché africain — pas de Wave, pas d'Orange Money.",
      solution:
        "Liggeyo Campus, produit de Liggeyo Groupe, se compose de deux briques : un Cockpit (la landing page publique, liggeyo.com) et un LMS marque blanche — l'espace réservé au formateur pour lancer sa propre école en ligne (domaine personnalisé, logo, couleurs) en 24h, uploader son contenu (vidéos, PDF, quiz), délivrer des certificats, suivre ses apprenants et encaisser via Wave et Orange Money, 0% de commission Liggeyo. Olèle Systems (olelesystems.company), école partenaire fondatrice, y a son espace LMS dédié avec son propre domaine.",
      fullStack: [
        "Next.js 16 (App Router · RSC) · React 19 · TypeScript",
        "Tailwind v4 · shadcn/ui",
        "Supabase (Postgres + Row Level Security)",
        "JWT custom (jose + bcryptjs) · validation Zod",
        "Sentry · Vercel",
        "Cockpit public (landing, acquisition)",
        "LMS multi-tenant marque blanche (espace formateur : contenu, certificats, apprenants)",
        "Paiements Wave / Orange Money",
      ],
      keyDecisions: [
        {
          title: "Paiements mobiles locaux plutôt que Stripe/PayPal",
          rationale:
            "Le marché cible utilise Wave et Orange Money au quotidien, pas la carte bancaire — les rails de paiement occidentaux auraient exclu la majorité des clients visés.",
        },
        {
          title: "JWT custom plutôt que Supabase Auth",
          rationale:
            "Contrôle total du flow (token rotation, cookies httpOnly + SameSite Strict, expiration personnalisée). Supabase Auth coûte des MAU et impose son UI — pas adapté à une plateforme multi-tenant comme Liggeyo.",
        },
        {
          title: "RLS Postgres plutôt que middleware Node",
          rationale:
            "La sécurité appliquée au niveau de la base limite le risque de fuite entre espaces formateurs, même si une route API contient un bug.",
        },
        {
          title: "Certificats HTML imprimables au lieu de PDF",
          rationale:
            "Pas de lib PDF lourde (~500 Ko). Le print CSS du browser génère un PDF parfait gratuitement. Bundle léger.",
        },
      ],
      metrics: [
        { label: "Activation client", value: "24h" },
        { label: "Commission plateforme", value: "0%" },
      ],
      learnings: [
        "Le pattern RSC + Supabase RLS est très efficace en coût/perf pour un LMS construit en solo.",
      ],
    },
  },
  {
    slug: "olele-systems",
    num: "02",
    name: "Olèle Systems",
    tag: "Site vitrine · Collaboration",
    year: "2025",
    status: "production",
    context: "Refonte du site d'Olèle Systems, formation et accompagnement e-commerce",
    decision: "Présenter clairement formations, coaching et résultats, et orienter vers le contact",
    cursorText: "Site vitrine · Collaboration",
    stack: ["Site vitrine", "Vercel"],
    repoUrl: null,
    liveUrl: "https://olelesystems.com/",
    caseStudy: {
      problem:
        "Olèle Systems, partenaire de Mouhamadou, propose des formations et un accompagnement pour entrepreneurs digitaux (e-commerce, web, IA, marketing). Son site public devait présenter clairement cette offre.",
      solution:
        "Refonte du site vitrine olelesystems.com, réalisée en collaboration : présentation du profil, des formations, du coaching et des résultats, avec un accès direct au contact. Les formations en ligne d'Olèle sont, elles, hébergées sur un espace Liggeyo (olelesystems.company).",
      fullStack: ["Site vitrine", "Vercel"],
      keyDecisions: [],
      metrics: [],
      learnings: [],
    },
  },
  {
    slug: "personal-os-v2",
    num: "03",
    name: "Personal OS V2",
    tag: "Dashboard de vie",
    year: "2026",
    status: "paused",
    context: "Études, budget et tâches au même endroit. En pause, je le consolide.",
    decision: "Les données sur l’appareil d’abord, la synchronisation ensuite",
    cursorText: "En pause",
    stack: ["Next.js 16", "Groq", "Framer Motion"],
    repoUrl: "https://github.com/LeM2003/personal-os-v2",
    liveUrl: null,
    caseStudy: {
      problem:
        "J'avais besoin d'un dashboard personnel unique pour gérer école (Master Data Science / IA), finances, tâches, journal et assistant IA. Notion est trop lourd, Apple Notes trop limité, les outils SaaS facturent et stockent mes données. Je voulais mes données sur mon appareil d'abord, avec un assistant IA.",
      solution:
        "Next.js 16 avec App Router et migration TypeScript récente. Refonte UI complète en 2026 avec Framer Motion pour les micro-interactions. API Groq pour l'assistant IA. Passage progressif de localStorage vers Supabase pour synchroniser plusieurs appareils. Le projet est en pause : je le consolide avant de le rouvrir.",
      fullStack: [
        "Next.js 16.2 (App Router)",
        "React 19 · TypeScript 5",
        "Tailwind v4",
        "Framer Motion (micro-interactions)",
        "API Groq",
        "Supabase (migration en cours)",
        "PWA · sw.js custom",
        "Playwright (tests E2E)",
        "Vercel",
      ],
      keyDecisions: [
        {
          title: "Groq pour l'assistant",
          rationale:
            "Pour un assistant utilisé tous les jours, la vitesse de réponse compte. Les modèles proposés par Groq évoluent : à revoir avant la réouverture.",
        },
        {
          title: "Local-first avec migration progressive vers Supabase",
          rationale:
            "Démarrer en localStorage = 0 friction setup. Migration Supabase quand le besoin de sync est réel, pas avant. Évite l'over-engineering V1.",
        },
        {
          title: "PWA avec sw.js custom plutôt que next-pwa",
          rationale:
            "Contrôle fin du cache (HTML jamais caché → pas de stale content) et notifications custom. next-pwa = trop d'abstraction pour ce qu'on veut.",
        },
      ],
      metrics: [],
      learnings: [
        "Refondre l'interface quand on a déjà des utilisateurs est pénible. Mieux vaut le faire avant un lancement large.",
        "Démarrer avec les données sur l'appareil n'est pas un compromis pour un outil personnel.",
      ],
    },
  },
  {
    slug: "muslim-app",
    num: "04",
    name: "MuslimApp",
    tag: "Application communautaire",
    year: "2026",
    status: "open-source",
    context: "Lire et écouter le Coran, retrouver les invocations, compter ses dhikr",
    decision: "Une application web légère, sans publicité, sans framework",
    cursorText: "PWA · gratuit",
    stack: ["PWA", "Open source"],
    repoUrl: "https://github.com/LeM2003/MuslimApp",
    liveUrl: "https://lem2003.github.io/MuslimApp/",
    caseStudy: {
      problem:
        "Lire le Coran, retrouver une invocation ou compter ses dhikr sur un téléphone modeste, sans publicité ni permissions inutiles.",
      solution:
        "Une application web en HTML, CSS et JavaScript : Coran à lire et à écouter, invocations et compteur de dhikr. Hébergée gratuitement sur GitHub Pages, code ouvert.",
      fullStack: [
        "HTML / CSS / JavaScript (sans framework)",
        "Service Worker",
        "Web App Manifest",
        "GitHub Pages (hébergement gratuit)",
      ],
      keyDecisions: [
        {
          title: "JavaScript simple plutôt que React ou Vue",
          rationale:
            "Pour ce besoin, un framework ajoute du poids sans rien apporter. Le code reste lisible et léger pour les téléphones modestes.",
        },
        {
          title: "Aucune publicité",
          rationale: "C'est un projet pour la communauté, pas un produit commercial.",
        },
      ],
      metrics: [],
      learnings: [],
    },
  },
  {
    slug: "import-manager-sn",
    num: "05",
    name: "ImportManager SN",
    tag: "Gestion d'import",
    year: "2025 – 2026",
    status: "open-source",
    context: "Le vrai coût d’un import vers le Sénégal, puis le suivi du stock",
    decision: "JavaScript simple, sans serveur, facile à reprendre",
    cursorText: "Multi-currency · JS",
    stack: ["JavaScript", "Web app"],
    repoUrl: "https://github.com/LeM2003/importmanager-sn",
    liveUrl: "https://lem2003.github.io/importmanager-sn/",
    caseStudy: {
      problem:
        "Qui importe vers le Sénégal jongle entre le dollar, le yuan, l'euro et le franc CFA : prix d'achat, change, transport, douane, marge. Une erreur de calcul coûte cher.",
      solution:
        "Une application web en JavaScript, sans serveur : elle calcule le coût d'un import et le prix de vente en FCFA, puis suit le stock. Les données restent dans le navigateur.",
      fullStack: ["JavaScript (sans framework)", "HTML / CSS", "Stockage dans le navigateur", "Hébergement GitHub Pages"],
      keyDecisions: [
        {
          title: "JavaScript simple plutôt que Next.js ou React",
          rationale: "Le code reste lisible par un développeur débutant, sans étape de construction.",
        },
        {
          title: "Taux de change saisi à la main",
          rationale: "Pas de service payant ni de dépendance externe : chacun saisit le taux qu'on lui applique vraiment.",
        },
      ],
      metrics: [{ label: "Devises", value: "USD · CNY · EUR · XOF" }],
      learnings: [
        "La bonne technique est celle que son utilisateur peut garder, pas celle à la mode.",
      ],
    },
  },
  {
    slug: "auryntix",
    num: "06",
    name: "Auryntix",
    tag: "Agence IA & Web",
    year: "2026 — en cours",
    status: "production",
    context: "Site vitrine d'une agence IA fondée à Dakar",
    decision: "GSAP + ScrollTrigger remplace Framer Motion pour des animations scroll 60fps sans layout shift",
    cursorText: "GSAP · Next.js 16",
    stack: ["Next.js 16", "GSAP", "Tailwind v4"],
    repoUrl: null,
    liveUrl: "https://auryntix.com",
    caseStudy: {
      problem:
        "Auryntix est une agence IA & Web basée à Dakar. Le site devait incarner le positionnement premium de l'agence — animations fluides, identité forte — sans les compromis habituels des templates SaaS génériques. Framer Motion introduisait des layout shifts et des re-renders inutiles sur les sections hero et expertise.",
      solution:
        "Migration complète vers GSAP 3 + ScrollTrigger. Architecture d'animations en couches : hero stagger (entrée des éléments H1 + sous-titres), ScrollReveal générique pour les sections, ScrollTrigger.batch pour l'expertise (stagger scroll-aware), AIVisual rebuildé avec timeline GSAP (draw-in + pulse organique), ApproachTimeline avec connector line progressive. next-intl pour l'i18n FR/EN. Déploiement Vercel direct.",
      fullStack: [
        "Next.js 16 (App Router)",
        "React 19 · TypeScript",
        "Tailwind v4",
        "GSAP 3 + ScrollTrigger",
        "@gsap/react (useGSAP hook)",
        "next-intl (FR/EN)",
        "Vercel",
      ],
      keyDecisions: [
        {
          title: "GSAP plutôt que Framer Motion",
          rationale:
            "ScrollTrigger.batch permet un stagger scroll-aware natif. GSAP `useGSAP` + `gsap.context().revert()` = cleanup automatique sans memory leaks. Framer Motion manque de contrôle fin sur les timelines complexes.",
        },
        {
          title: "ScrollReveal générique partagé",
          rationale:
            "Un composant `<ScrollReveal>` réutilisable sur toutes les sections évite de dupliquer la logique GSAP. Chaque section déclare juste ses enfants — le composant gère l'animation.",
        },
        {
          title: "prefersReducedMotion() vérifié partout",
          rationale:
            "Accessibilité non-négociable. Si l'utilisateur a activé 'réduire les animations' dans son OS, toutes les animations GSAP sont court-circuitées.",
        },
      ],
      metrics: [
        { label: "Animations", value: "60fps stables" },
        { label: "Langues", value: "FR / EN" },
        { label: "Déploiement", value: "Vercel (prod)" },
        { label: "Layout shifts", value: "0 (CLS = 0)" },
      ],
      learnings: [
        "GSAP est la référence mondiale pour les animations web complexes — pas un luxe, un outil de précision.",
        "Enregistrer ScrollTrigger une seule fois dans un module partagé évite les conflits de plugins.",
        "Une agence doit manger sa propre cuisine : si tu vends du web premium, ton site doit être le meilleur exemple de ce que tu fais.",
      ],
    },
  },
  {
    slug: "daba-email-assistant",
    num: "07",
    name: "DABA Email Assistant",
    tag: "Assistant email IA",
    year: "2026",
    status: "production",
    context: "Assistant email IA pour Gmail/Outlook/Yahoo, co-développé avec Ibrahima Diouf",
    decision: "Zéro accès à la boîte mail (pas d'OAuth) : lit uniquement l'écran, intervient juste avant l'envoi",
    cursorText: "Zéro OAuth · Chrome",
    stack: ["Extension Chrome", "Gmail / Outlook / Yahoo"],
    repoUrl: null,
    liveUrl: null,
    caseStudy: {
      problem:
        "La plupart des assistants email IA demandent un accès complet à la boîte mail via OAuth pour «mieux vous aider» — lecture de tous les emails, accès permanent aux données. C'est le compromis confidentialité standard du marché.",
      solution:
        "DABA ne demande aucun accès à la boîte mail : pas d'OAuth, pas de lecture de la boîte. Il lit uniquement ce qui est affiché à l'écran au moment où on lui demande d'agir. Parce qu'il est dans la page, il peut intervenir au moment critique — juste avant l'envoi — pour repérer un mauvais destinataire, un reply-all involontaire ou une donnée sensible, et retenir l'email le temps de poser la question.",
      fullStack: ["Extension Chrome", "Intégration Gmail / Outlook / Yahoo"],
      keyDecisions: [
        {
          title: "Aucun accès mailbox plutôt qu'OAuth complet",
          rationale:
            "Retirer une capacité très demandée (l'accès à la boîte) a ouvert une possibilité plus intéressante : intervenir juste avant l'envoi plutôt que se contenter de lire après coup.",
        },
      ],
      metrics: [],
      learnings: [
        "Une contrainte technique peut devenir un avantage produit lorsqu'elle force à résoudre le vrai problème.",
      ],
    },
  },
  {
    slug: "ndimbeul",
    num: "08",
    name: "Ndimbeul",
    tag: "Vente sans stock",
    year: "2026",
    status: "active",
    context: "Vendre sans stock au Sénégal, construit avec des partenaires",
    decision: "Catalogue + commande en 1 clic + livraison COD, commissions versées chaque vendredi",
    cursorText: "Sans stock · COD",
    stack: ["Marketplace", "Livraison COD"],
    repoUrl: null,
    liveUrl: "https://ndimbeul.app",
    caseStudy: {
      problem:
        "Vendre en ligne au Sénégal sans capital de départ pour du stock reste difficile — il faut soit investir dans l'inventaire, soit gérer soi-même la logistique de livraison.",
      solution:
        "Ndimbeul propose un catalogue de produits que n'importe qui peut revendre sans détenir de stock : commande en un clic, livraison contre paiement à la réception (COD), commissions versées chaque vendredi aux vendeurs. Construit avec des partenaires, pas en solo.",
      fullStack: ["Catalogue produits", "Livraison COD", "Paiement des commissions"],
      keyDecisions: [],
      metrics: [{ label: "Versement des commissions", value: "Chaque vendredi" }],
      learnings: [],
    },
  },
  {
    slug: "mce-senegal",
    num: "09",
    name: "MCE Sénégal",
    tag: "Site institutionnel · Back-office",
    year: "2026",
    status: "production",
    context: "Refonte de mcesenegal.com, la Maison de la Création d'Entreprise au Sénégal — réalisée avec Auryntix",
    decision: "Remplacer un site WordPress par un site Next.js avec back-office de candidatures, sans perdre ni les anciennes URL ni la messagerie",
    cursorText: "Refonte · CRM des candidatures",
    stack: ["Next.js 16", "Supabase", "Cloudflare"],
    repoUrl: null,
    liveUrl: "https://mcesenegal.com",
    caseStudy: {
      problem:
        "La Maison de la Création d'Entreprise accompagne les porteurs de projet au Sénégal. Son ancien site WordPress présentait mal l'offre et ne permettait pas de traiter les candidatures des entrepreneurs dans un outil structuré.",
      solution:
        "Refonte complète du site en Next.js 16 rendu côté serveur, avec un back-office : les candidatures arrivent dans une base Supabase et sont traitées par l'équipe selon des rôles (gestion des candidatures, super-administrateur). Les articles de l'ancien site ont été migrés, les anciennes URL WordPress redirigées de façon permanente, et le domaine migré vers Cloudflare en préservant la messagerie de l'équipe. Les emails transactionnels passent par Resend.",
      fullStack: [
        "Next.js 16 (App Router, rendu serveur) · TypeScript",
        "Supabase (Postgres + Row Level Security, rôles via fonction SECURITY DEFINER)",
        "Cloudflare Workers via OpenNext · DNS Cloudflare",
        "Resend (emails transactionnels)",
      ],
      keyDecisions: [
        {
          title: "Rendu serveur plutôt qu'export statique",
          rationale:
            "Un site statique ne peut ni protéger un back-office ni afficher des contenus publiés après le déploiement. Le choix a été fait avant de commencer, pour ne pas devoir changer d'hébergement en cours de route.",
        },
        {
          title: "Accès au back-office par rôles, vérifiés dans la base",
          rationale:
            "Les droits sont contrôlés par des politiques RLS qui s'appuient sur une fonction SECURITY DEFINER, et l'inscription publique est désactivée : un visiteur ne peut pas se créer un compte d'équipe.",
        },
        {
          title: "Migration DNS sans couper les emails",
          rationale:
            "Avant de basculer le domaine : relevé de la configuration existante, vérification de DNSSEC, enregistrements de messagerie laissés hors du proxy Cloudflare. Le risque d'une migration n'est pas le site, c'est la messagerie du client.",
        },
        {
          title: "Redirections des anciennes URL",
          rationale:
            "Les pages de l'ancien WordPress encore indexées par Google redirigent vers leurs nouvelles équivalentes, vérifiées dans le manifeste de build avant la mise en ligne.",
        },
      ],
      metrics: [],
      learnings: [
        "Une interface convaincante peut être branchée sur un schéma supposé : il faut toujours la confronter aux tables et contraintes réelles avant de la déclarer prête.",
        "Un « build validé » écrit dans une note ne remplace pas un build relancé soi-même.",
        "Ces pièges sont maintenant documentés dans ma boîte à outils et réutilisés sur chaque nouveau projet.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | null {
  return projects.find((p) => p.slug === slug) || null;
}

/**
 * Retourne le projet précédent et suivant pour la navigation
 * en bas de page d'étude de cas.
 */
export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? projects[idx - 1] : null,
    next: idx < projects.length - 1 ? projects[idx + 1] : null,
  };
}
