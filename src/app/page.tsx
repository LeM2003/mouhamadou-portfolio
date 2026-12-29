import type { Metadata } from "next";
import Link from "next/link";
import { CommandPaletteTrigger } from "@/components/CommandPaletteTrigger";
import { CopierAdresse } from "@/components/accueil/CopierAdresse";
import { Explorateur } from "@/components/accueil/Explorateur";
import { Mur } from "@/components/accueil/Mur";
import { identite, SITE_URL, TIKTOK, X } from "@/lib/identite";
import { jsonLdString, personJsonLd } from "@/lib/seo-identite";
import { projetsAccueil, videosAccueil, WHATSAPP } from "@/data/accueil";
import "./accueil.css";

// Titre et description hérités de src/app/layout.tsx ; seule la canonique est propre à la home.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const EMAIL = identite.email!;
const ESTIMATION_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Demande d'estimation")}&body=${encodeURIComponent("Bonjour Mouhamadou,\n\nJe souhaite une estimation.\n\nMon besoin : \nDélai souhaité : \nBudget indicatif (facultatif) : \n\nMerci !")}`;

// Preuves vérifiables (chiffres constatés le 16/11/2026). À remettre à jour à la main, jamais « arrondis en mieux ».
// Le chiffre d'apprenants est celui d'une école cliente : à publier avec son accord.
const preuves = [
  {
    titre: "Valeur",
    accroche: "Un produit en production, utilisé par de vraies écoles.",
    detail:
      "Liggeyo Campus, par Liggeyo Groupe, permet à une école de vendre ses formations en ligne. L'une d'elles compte aujourd'hui plus de 170 apprenants, qui paient par Wave et Orange Money.",
  },
  {
    titre: "Rigueur",
    accroche: "Un produit qui tient dans la durée.",
    detail:
      "Près de 1 500 tests automatisés. Chaque école est isolée des autres. Les contrats, avis et acceptations sont horodatés et tracés. Les limites sont documentées, pas cachées.",
  },
  {
    titre: "Expertise",
    accroche: "Produit, données et IA.",
    detail:
      "Licence en statistiques et informatique décisionnelle (BEM Dakar, mémoire mention Très Bien). Master en Data Science et IA en cours (SWISS UMEF). Deuxième sur neuf équipes au bootcamp IA et Machine Learning GalsenAI × Umef Tech Community, avec SénéCare AI.",
    lien: { label: "Lire le post LinkedIn", href: "https://lnkd.in/p/egf2ctnv" },
  },
] as const;

const RECRUTE_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Un poste à vous proposer")}&body=${encodeURIComponent("Bonjour Mouhamadou,\n\nLe poste : \nL'entreprise : \n")}`;
const CV_PDF = "/CV-Mouhamadou-Diouf.pdf";

const autresEtudes = [
  { href: "/projects/daba-email-assistant", nom: "DABA : assistant e-mail avec IA" },
  { href: "/projects/mce-senegal", nom: "MCE Sénégal : refonte d’un site et de son espace candidatures" },
];

const expertise = [
  {
    title: "Développement web & SaaS",
    detail: "Landing pages, sites vitrine, MVP SaaS et applications. Besoin : une présence ou un produit en ligne fiable. Livrables : pages, application, déploiement.",
  },
  {
    title: "Analyse de données & Power BI",
    detail: "Exploration de vos données, tableaux de bord lisibles, premiers modèles si pertinent. Besoin : décider à partir de vos chiffres. Livrables : analyse, dashboard, recommandations.",
  },
  {
    title: "Automatisation & intégration IA",
    detail: "Assistants IA, RAG, automatisation de tâches. Besoin : gagner du temps sur le répétitif. Livrables : fonctionnalité intégrée, pipeline automatisé, documentation des limites.",
  },
  {
    title: "Renfort d'équipe (régie)",
    detail: "Une présence dev/product dans votre équipe, à distance depuis Dakar. Besoin : un renfort ponctuel encadré. Livrables : contributions sur vos sprints, communication directe.",
  },
];

const steps = [
  "Premier échange gratuit",
  "Analyse du besoin",
  "Proposition chiffrée",
  "Validation",
  "Réalisation",
];

export default function Home() {
  return (
    <div className="accueil">
      {/* Données structurées — ProfilePage dont l'entité principale est la Person
          définie une seule fois dans src/lib/identite.ts (même @id partout). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: SITE_URL,
            // @context déjà porté par ProfilePage : on le retire de l'entité imbriquée.
            mainEntity: (({ "@context": _ctx, ...person }) => person)(personJsonLd(identite)),
          }),
        }}
      />
      <a className="saut" href="#projets">
        Aller aux projets
      </a>

      <header className="ouverture">
        <div className="texte">
          <nav className="menu" aria-label="Menu">
            <a href="#projets">Projets</a>
            <Link href="/services">Services</Link>
            <Link href="/collaboration">CV</Link>
            <a className="large-seul" href="#a-propos">
              À propos
            </a>
            <a href="#contact">Contact</a>
            <CommandPaletteTrigger className="chercher" />
          </nav>
          <h1>Mouhamadou Diouf</h1>
          <p className="metier">Développeur web et IA à Dakar</p>
          <p className="phrase">Je développe des applications web, sur place ou à distance.</p>
          <div className="actions">
            <a className="bouton plein" href={CV_PDF} target="_blank" rel="noopener">
              Mon CV<span className="lu"> (PDF, nouvel onglet)</span>
            </a>
            <a className="bouton" href="#contact">
              Me contacter
            </a>
          </div>
          <p className="direct">
            <span>En production :</span>{" "}
            <a href="https://liggeyo.com" target="_blank" rel="noopener noreferrer">
              liggeyo.com
            </a>{" "}
            <a href="https://ndimbeul.app" target="_blank" rel="noopener noreferrer">
              ndimbeul.app
            </a>
          </p>
        </div>
        <div className="facade">
          <Mur />
          {/* eslint-disable-next-line @next/next/no-img-element -- 62 Ko, déjà à la bonne taille */}
          <img
            className="photo"
            src="/mouhamadou-diouf.jpg"
            width={600}
            height={600}
            fetchPriority="high"
            alt="Mouhamadou Diouf en tunique bleu-vert, devant un mur ocre en claustras"
          />
        </div>
      </header>

      <nav className="besoins" aria-labelledby="titre-besoins">
        <div className="large">
          <p id="titre-besoins">Votre besoin&nbsp;?</p>
          <ul>
            {projetsAccueil.map((p) => (
              <li key={p.cle}>
                {/* <a> et non <Link> : l'explorateur écoute le changement d'ancre du navigateur */}
                <a href={`#${p.cle}`}>
                  <span>
                    <b>{p.besoin}</b>
                    <small>{p.nom}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main>
        <Explorateur>
          <div className="autres">
            <h3>Autres études de cas</h3>
            <ul>
              {autresEtudes.map((e) => (
                <li key={e.href}>
                  <Link href={e.href}>{e.nom}</Link>
                </li>
              ))}
            </ul>
          </div>
        </Explorateur>

        {/* Diouf Builds : liens simples vers TikTok, sans lecteur ni image distante. */}
        <section className="builds" aria-labelledby="titre-builds">
          <div className="large">
            <div className="builds-tete">
              <h2 id="titre-builds">Diouf Builds</h2>
              <p>
                Moi, c’est <b>Mouhamadou Diouf</b>. Sous le nom Diouf Builds, j’explique en vidéos courtes des problèmes
                concrets : encaisser en ligne, fiabiliser une IA, passer d’une application à un produit.
              </p>
              <a className="lien" href={TIKTOK} target="_blank" rel="noopener noreferrer">
                @mouha.m.10 sur TikTok<span className="lu"> (nouvel onglet)</span>
              </a>
            </div>
            <ul className="videos">
              {videosAccueil.map((v) => (
                <li key={v.url}>
                  <div className="affiche">
                    <svg className="motif" viewBox="0 0 100 100" aria-hidden="true">
                      {v.motif.flatMap((ligne, j) =>
                        [...ligne].map((c, i) => (
                          <g key={`${i}-${j}`} className={c === "#" ? "ouvert" : "plein-mur"} transform={`translate(${i * 20} ${j * 20})`}>
                            <path className="fond" d="M1 1h18v18H1z" />
                            {c === "#" && (
                              <>
                                <path fill="#02303f" d="M1 1h18l-5 5H6z" />
                                <path fill="#03425a" d="M1 1l5 5v8l-5 5z" />
                                <path fill="#6fa9bd" d="M19 1v18l-5-5V6z" />
                                <path fill="#2f7c97" d="M1 19l5-5h8l5 5z" />
                              </>
                            )}
                          </g>
                        )),
                      )}
                    </svg>
                    <h3>
                      <a href={v.url} target="_blank" rel="noopener noreferrer">
                        {v.sujet}
                        <span className="lu">, vidéo TikTok de {v.duree} secondes (nouvel onglet)</span>
                      </a>
                    </h3>
                    <p className="lecture" aria-hidden="true">
                      <svg width="34" height="34" viewBox="0 0 34 34">
                        <path fill="#fff" d="M0 0h34v34H0z" />
                        <path fill="#053d53" d="M13 10l12 7-12 7z" />
                      </svg>
                      {v.duree}&nbsp;s
                    </p>
                  </div>
                  <p className="liee">
                    {v.projet.lien}&nbsp;: <Link href={v.projet.href}>{v.projet.nom}</Link>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bloc" id="services" aria-labelledby="titre-services">
          <div className="large">
            <div className="duo">
              <div>
                <h2 id="titre-services">Ce que je peux faire pour vous</h2>
                <p className="intro">
                  Votre projet détermine le périmètre, les livrables et l’estimation. Sur devis, après étude de votre
                  besoin.
                </p>
                <div className="actions">
                  <a className="bouton plein" href={ESTIMATION_MAILTO}>
                    Demander une estimation
                  </a>
                  <Link className="bouton" href="/services">
                    Tous les services
                  </Link>
                </div>
              </div>
              <div>
                {expertise.map((e) => (
                  <details key={e.title} className="offre">
                    <summary>
                      {e.title}
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M9 2v14M2 9h14" />
                      </svg>
                    </summary>
                    <p>{e.detail}</p>
                    <a className="lien" href={ESTIMATION_MAILTO}>
                      Demander une estimation
                    </a>
                  </details>
                ))}
              </div>
            </div>
            <ol className="etapes" aria-label="Comment on travaille ensemble">
              {steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </section>

        {/* Règle : uniquement des faits vérifiables. Aucun chiffre inventé, aucun témoignage fabriqué. */}
        <section className="bloc" id="preuves" aria-labelledby="titre-preuves">
          <div className="large">
            <h2 id="titre-preuves">Valeur, rigueur, expertise</h2>
            <div className="preuves">
              {preuves.map((p) => (
                <div key={p.titre}>
                  <p className="quoi">{p.titre}</p>
                  <h3>{p.accroche}</h3>
                  <p>{p.detail}</p>
                  {"lien" in p && (
                    <a className="lien" href={p.lien.href} target="_blank" rel="noopener noreferrer">
                      {p.lien.label}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="fin">
          <section className="apropos" id="a-propos" aria-labelledby="titre-apropos">
            <h2 id="titre-apropos">À propos</h2>
            <dl className="faits">
              <div>
                <dt>Travail</dt>
                <dd>Développeur et Data Analyst junior chez Auryntix, agence IA et web à Dakar, depuis juin 2026.</dd>
              </div>
              <div>
                <dt>Études</dt>
                <dd>
                  Master Data Science et IA, Swiss UMEF Dakar, en&nbsp;cours. Licence Statistiques et Informatique
                  Décisionnelle, BEM&nbsp;Dakar.
                </dd>
              </div>
              <div>
                <dt>Outils</dt>
                <dd>
                  Next.js, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Supabase, Python, Claude, Groq, Gemini.
                </dd>
              </div>
            </dl>
            <Link className="lien" href="/collaboration">
              Voir tout mon parcours
            </Link>
          </section>

          <section className="contact" id="contact" aria-labelledby="titre-contact">
            <h2 id="titre-contact">Écrivez-moi</h2>
            <p>Premier échange gratuit. Je réponds sous 24 h, depuis Dakar (GMT+0).</p>
            <div className="actions deux">
              <a className="bouton blanc whatsapp" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                Écrire sur WhatsApp
              </a>
              <a className="bouton" href={ESTIMATION_MAILTO}>
                J’ai un projet
              </a>
              <a className="bouton" href={RECRUTE_MAILTO}>
                Je recrute
              </a>
            </div>
            <CopierAdresse email={EMAIL} />
            <p className="reseaux">
              <a href="https://www.linkedin.com/in/mouhamadoudiouf" target="_blank" rel="noreferrer">
                LinkedIn
              </a>{" "}
              <a href="https://github.com/LeM2003" target="_blank" rel="noreferrer">
                GitHub
              </a>{" "}
              <a href={X} target="_blank" rel="noreferrer">
                X
              </a>{" "}
              <a href={CV_PDF} target="_blank" rel="noopener">
                Mon CV (PDF)
              </a>
            </p>
          </section>
        </div>
      </main>

      <footer className="pied">
        <div className="large">
          <span>© {new Date().getFullYear()} Mouhamadou Diouf, Diouf Builds, Dakar</span>
          <nav aria-label="Liens secondaires">
            <Link href="/collaboration">Parcours et CV</Link>
            <Link href="/now">Maintenant</Link>
            <Link href="/card">Carte</Link>
            <Link href="/lab/rag">Lab</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
