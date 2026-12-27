/**
 * Les trois projets montrés sur l'accueil, avec leurs captures.
 * Règle : uniquement des faits vérifiés. Pas de slogan, pas de chiffre inventé.
 */
export type ProjetAccueil = {
  cle: "liggeyo" | "ndimbeul" | "pos";
  fiche: string;
  nom: string;
  court: string;
  site: string;
  titre: string;
  role: string;
  probleme: string;
  fait: string;
  avec?: string;
  accroche: string;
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
    probleme: "Un formateur veut vendre ses cours en ligne et être payé par Wave ou Orange Money.",
    fait: "Chaque formateur a sa propre école : vidéos, quiz, certificats, suivi des élèves et paiement. Les données de chaque école restent séparées.",
    avec: "Next.js, React, TypeScript, Supabase.",
    accroche: "« Vous savez faire. Vendez votre formation. »",
  },
  {
    cle: "ndimbeul",
    fiche: "/projects/ndimbeul",
    nom: "NDIMBEUL",
    court: "Vente sans stock au Sénégal",
    site: "ndimbeul.app",
    titre: "Vendre sans stock au Sénégal",
    role: "Développeur, 2026. En\u00a0production.",
    probleme: "Un vendeur veut proposer des produits sans avoir de stock à lui.",
    fait: "J’ai travaillé comme développeur sur la plateforme : catalogue, commandes, paiement à la livraison et commissions des vendeurs.",
    accroche: "« Les winners, déjà sur place. »",
  },
  {
    cle: "pos",
    fiche: "/projects/personal-os-v2",
    nom: "Personal OS",
    court: "Études, budget et tâches",
    site: "personal-os.click",
    titre: "Un tableau de bord personnel",
    role: "Fondateur et développeur, 2026.",
    probleme: "Une personne veut suivre ses études, son budget et ses tâches au même endroit.",
    fait: "Un tableau de bord qui réunit les trois, avec un assistant IA.",
    avec: "Next.js, TypeScript, Groq.",
    accroche: "« Tu as du mal à gérer ta vie ? Reprends-la en main. »",
  },
];
