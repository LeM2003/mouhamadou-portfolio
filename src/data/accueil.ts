/**
 * Contenu interactif de l'accueil : ce que le personnage répond, les vidéos.
 * Règle : uniquement des faits vérifiés. Pas de chiffre inventé, pas de faux avis.
 */
import { TIKTOK } from "@/lib/identite";

export const WHATSAPP = "https://wa.me/221783019983";

export const lienWhatsApp = (message: string) => `${WHATSAPP}?text=${encodeURIComponent(message)}`;

export type Pose = "modele" | "explique" | "montre" | "reflechit" | "bravo";

export type Cas = {
  question: string;
  pose: Pose;
  reponse: string;
  voir: { label: string; href: string };
  /** Brouillon WhatsApp : le visiteur le complète et l'envoie lui-même. */
  message: string;
};

export const cas: Cas[] = [
  {
    question: "Vendre mes formations",
    pose: "montre",
    reponse: "J’ai créé Liggeyo Campus pour ça : votre école en ligne, et vos élèves paient par Wave ou Orange Money.",
    voir: { label: "Voir Liggeyo Campus", href: "#liggeyo" },
    message:
      "Bonjour Mouhamadou,\n\nJ’ai vu Liggeyo Campus sur votre portfolio. Je voudrais vendre mes formations en ligne.\n\nCe que j’enseigne : \nOù j’en suis : ",
  },
  {
    question: "Vendre sans stock",
    pose: "explique",
    reponse: "J’ai travaillé sur NDIMBEUL : le vendeur choisit dans un catalogue, le client paie à la livraison.",
    voir: { label: "Voir NDIMBEUL", href: "#ndimbeul" },
    message:
      "Bonjour Mouhamadou,\n\nJ’ai vu NDIMBEUL sur votre portfolio. Je voudrais faire développer ma boutique en ligne.\n\nCe que je veux vendre : \nCe que la boutique doit permettre : \nDélai souhaité : ",
  },
  {
    question: "Calculer un import",
    pose: "reflechit",
    reponse: "Le prix du fournisseur n’est jamais le vrai prix. Mettez vos chiffres, je vous montre ce que chaque pièce vous coûte.",
    voir: { label: "Faire le calcul", href: "#essayer" },
    message: "Bonjour Mouhamadou,\n\nJ’ai essayé votre calcul d’import. Je voudrais un outil pour mon commerce.\n\nCe que j’importe : \nCe que je veux suivre : ",
  },
  {
    question: "Tout suivre au même endroit",
    pose: "explique",
    reponse: "C’est l’idée de Personal OS : études, budget et tâches au même endroit. Je peux construire le vôtre.",
    voir: { label: "Voir Personal OS", href: "#pos" },
    message:
      "Bonjour Mouhamadou,\n\nJ’ai vu Personal OS sur votre portfolio. Je voudrais faire développer mon propre tableau de bord.\n\nCe que je veux suivre : \nQui va l’utiliser : \nDélai souhaité : ",
  },
  {
    question: "Je recrute",
    pose: "bravo",
    reponse: "Je suis développeur web et IA, à Dakar ou à distance. Mon parcours tient sur une page.",
    voir: { label: "Lire mon CV", href: "/CV-Mouhamadou-Diouf.pdf" },
    message: "Bonjour Mouhamadou,\n\nJe vous écris pour un poste.\n\nLe poste : \nL’entreprise : ",
  },
];

/** Vidéos publiques Diouf Builds. Identifiants en texte : ils dépassent la précision d'un nombre JS. */
export const videosAccueil = [
  { url: `${TIKTOK}/video/7719931786112929025`, titre: "Encaisser sans Stripe au Sénégal", duree: 24 },
  { url: `${TIKTOK}/video/7722155072276385076`, titre: "L’IA annonce zéro au lieu de 39", duree: 31 },
  { url: `${TIKTOK}/video/7717033029914447122`, titre: "Passer d’une application IA à un produit", duree: 51 },
];

/** La vidéo dont l'image est montrée à côté de la liste. */
export const videoAffiche = { url: `${TIKTOK}/video/7723322034041654549`, titre: "Construire depuis Dakar, sérieux ?" };
