/**
 * Les trois projets montrés sur l'accueil, avec leurs captures.
 * Règle : uniquement des faits vérifiés. Pas de slogan, pas de chiffre inventé.
 */
import { TIKTOK } from "@/lib/identite";

export const WHATSAPP = "https://wa.me/221783019983";

export type ProjetAccueil = {
  cle: "liggeyo" | "ndimbeul" | "pos";
  fiche: string;
  nom: string;
  court: string;
  site: string;
  titre: string;
  role: string;
  /** Le besoin dit par un client : entrée directe depuis le haut de l'accueil. */
  besoin: string;
  probleme: string;
  /** « Ma décision » seulement quand elle est bien la sienne. */
  decisionTitre: string;
  decision: string;
  resultat: string;
  avec?: string;
  accroche: string;
  /** Le passage de la capture qui sert de preuve. Tracés relevés sur les captures
   *  (pc : repère 960 × 645, téléphone : 390 × 800). À reprendre si une capture change. */
  preuve: { legende: string; pc: string; tel: string };
  /** Brouillon WhatsApp : le visiteur le complète et l'envoie lui-même. */
  contact: { bouton: string; message: string };
};

export const projetsAccueil: ProjetAccueil[] = [
  {
    cle: "liggeyo",
    fiche: "/projects/liggeyo",
    nom: "Liggeyo Campus",
    court: "Écoles en ligne pour formateurs",
    site: "liggeyo.com",
    titre: "Une école en ligne pour chaque formateur",
    role: "Créateur, de 2025 à aujourd’hui. En\u00a0production.",
    besoin: "Vendre mes formations",
    probleme: "Un formateur veut vendre ses cours en ligne et être payé par Wave ou Orange Money.",
    decisionTitre: "Ma décision",
    decision:
      "Le paiement par Wave et Orange Money plutôt que par carte, et une école propre à chaque formateur, aux données séparées.",
    resultat: "Une plateforme en production : vidéos, quiz, certificats, suivi des élèves et paiement.",
    avec: "Next.js, React, TypeScript, Supabase.",
    accroche: "« Vous savez faire. Vendez votre formation. »",
    preuve: {
      legende: "Souligné à l’écran : les élèves paient par Wave ou Orange Money.",
      pc: "M230 473Q322 469 413 472M76 494Q99 491 122 493",
      tel: "M20 364Q126 360 235 363",
    },
    contact: {
      bouton: "Parler de ma formation",
      message:
        "Bonjour Mouhamadou,\n\nJ’ai vu Liggeyo Campus sur votre portfolio. Je voudrais vendre mes formations en ligne.\n\nCe que j’enseigne : \nOù j’en suis : ",
    },
  },
  {
    cle: "ndimbeul",
    fiche: "/projects/ndimbeul",
    nom: "NDIMBEUL",
    court: "Vente sans stock au Sénégal",
    site: "ndimbeul.app",
    titre: "Vendre sans stock au Sénégal",
    role: "Développeur, 2026. En\u00a0production.",
    besoin: "Vendre sans stock",
    probleme: "Un vendeur veut proposer des produits sans avoir de stock à lui.",
    decisionTitre: "Le choix de l’équipe",
    decision: "Un catalogue prêt à revendre, le paiement à la livraison et une commission pour le vendeur.",
    resultat:
      "Une plateforme en ligne, où j’ai travaillé comme développeur : catalogue, commandes, paiement à la livraison et commissions.",
    accroche: "« Les winners, déjà sur place. »",
    preuve: {
      legende: "Souligné à l’écran : le stock est dans l’entrepôt à Dakar, pas chez le vendeur.",
      pc: "M506 391Q608 387 710 390",
      tel: "M215 398Q287 394 360 397M166 424Q195 421 224 423",
    },
    contact: {
      bouton: "Discuter de ma boutique",
      message:
        "Bonjour Mouhamadou,\n\nJ’ai vu NDIMBEUL sur votre portfolio. Je voudrais faire développer ma boutique en ligne.\n\nCe que je veux vendre : \nCe que la boutique doit permettre : \nDélai souhaité : ",
    },
  },
  {
    cle: "pos",
    fiche: "/projects/personal-os-v2",
    nom: "Personal OS",
    court: "Études, budget et tâches",
    site: "personal-os.click",
    titre: "Un tableau de bord personnel",
    role: "Fondateur et développeur, 2026.",
    besoin: "Tout suivre au même endroit",
    probleme: "Une personne veut suivre ses études, son budget et ses tâches au même endroit.",
    decisionTitre: "Ma décision",
    decision: "Démarrer avec les données sur l’appareil, et n’ajouter la synchronisation qu’ensuite.",
    resultat: "Un tableau de bord en ligne qui réunit les trois, avec un assistant IA.",
    avec: "Next.js, TypeScript, Groq.",
    accroche: "« Tu as du mal à gérer ta vie ? Reprends-la en main. »",
    preuve: {
      legende: "Souligné à l’écran : la promesse d’un seul endroit.",
      pc: "M282 228Q327 224 373 227",
      tel: "M32 214Q83 210 134 213",
    },
    contact: {
      bouton: "Créer mon tableau de bord",
      message:
        "Bonjour Mouhamadou,\n\nJ’ai vu Personal OS sur votre portfolio. Je voudrais faire développer mon propre tableau de bord.\n\nCe que je veux suivre : \nQui va l’utiliser : \nDélai souhaité : ",
    },
  },
];

/**
 * Vidéos publiques Diouf Builds (relevé Jarvis du 24/12/2026). De simples liens : rien n'est
 * chargé depuis TikTok. Identifiants en texte : ils dépassent la précision d'un nombre JS.
 * `motif` : un # = une ouverture de claustra. `projet` : même thème, pas forcément montré en vidéo.
 */
export const videosAccueil = [
  {
    url: `${TIKTOK}/video/7719931786112929025`,
    duree: 24,
    sujet: "Encaisser sans Stripe au Sénégal",
    motif: [".###.", "#...#", "#.#.#", "#...#", ".###."],
    projet: { lien: "Lecture complémentaire", href: "/projects/liggeyo", nom: "Liggeyo Campus" },
  },
  {
    url: `${TIKTOK}/video/7722155072276385076`,
    duree: 31,
    sujet: "L’IA annonce zéro au lieu de 39 : une erreur de requête",
    motif: [".###.", ".#.#.", ".#.#.", ".#.#.", ".###."],
    projet: { lien: "Sur un thème proche", href: "/projects/personal-os-v2", nom: "Personal OS et son assistant IA" },
  },
  {
    url: `${TIKTOK}/video/7717033029914447122`,
    duree: 51,
    sujet: "Passer d’une application IA à un produit",
    motif: ["....#", "...##", "..###", ".####", "#####"],
    projet: { lien: "Sur un thème proche", href: "/projects/daba-email-assistant", nom: "DABA, assistant e-mail avec IA" },
  },
];
