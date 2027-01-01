import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CommandPaletteTrigger } from "@/components/CommandPaletteTrigger";
import { Calculateur } from "@/components/accueil/Calculateur";
import { Captures } from "@/components/accueil/Captures";
import { CopierAdresse } from "@/components/accueil/CopierAdresse";
import { Guide } from "@/components/accueil/Guide";
import { Mur } from "@/components/accueil/Mur";
import { identite, SITE_URL, TIKTOK, X } from "@/lib/identite";
import { jsonLdString, personJsonLd } from "@/lib/seo-identite";
import { lienWhatsApp, videoAffiche, videosAccueil } from "@/data/accueil";
import "./accueil.css";

// Titre et description hérités de src/app/layout.tsx ; seule la canonique est propre à la home.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const EMAIL = identite.email!;
const mail = (sujet: string, corps: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
const ESTIMATION = mail(
  "Demande d'estimation",
  "Bonjour Mouhamadou,\n\nJe souhaite une estimation.\n\nMon besoin : \nDélai souhaité : \nBudget indicatif (facultatif) : ",
);
const PROJET = mail("Demande d'estimation", "Bonjour Mouhamadou,\n\nMon besoin : ");
const RECRUTE = mail("Un poste à vous proposer", "Bonjour Mouhamadou,\n\nLe poste : \nL'entreprise : ");
const BONJOUR = lienWhatsApp("Bonjour Mouhamadou,\n\nJ’ai vu votre portfolio.\n\nMon besoin : ");
const CV_PDF = "/CV-Mouhamadou-Diouf.pdf";

const offres = [
  ["Développement web et SaaS", "Landing pages, sites vitrine, MVP SaaS et applications. Vous recevez les pages, l’application et sa mise en ligne."],
  ["Analyse de données et Power BI", "Exploration de vos données et tableaux de bord lisibles, pour décider à partir de vos chiffres."],
  ["Automatisation et intégration IA", "Assistants IA, recherche dans vos documents, tâches répétitives automatisées, avec les limites écrites noir sur blanc."],
  ["Renfort d’équipe", "Un développeur dans votre équipe, à distance depuis Dakar, sur vos sprints."],
];

const etapes = ["Premier échange gratuit", "Analyse du besoin", "Proposition chiffrée", "Validation", "Réalisation"];

/** Lien vers un autre site : nouvel onglet, annoncé aux lecteurs d'écran. */
function Dehors({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="lu"> (nouvel onglet)</span>
    </a>
  );
}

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

      <Guide
        menu={
          <>
            <nav className="menu" aria-label="Menu">
              <a href="#projets">Projets</a>
              <a href="#services">Services</a>
              <Link href="/collaboration">CV</Link>
              <Link href="/en" lang="en">For recruiters</Link>
              <a className="apropos" href="#a-propos">
                À propos
              </a>
              <a href="#contact">Contact</a>
              <CommandPaletteTrigger className="chercher" />
            </nav>
            <Mur />
          </>
        }
      >
        <h1>Mouhamadou Diouf, développeur web et IA à Dakar</h1>
        <p className="promesse">Vous avez un besoin. J’en fais une application.</p>
        <div className="actions">
          <Dehors className="bt plein" href={BONJOUR}>
            Écrire sur WhatsApp
          </Dehors>
          <a className="bt" href={CV_PDF} target="_blank" rel="noopener">
            Mon CV<span className="lu"> (PDF, nouvel onglet)</span>
          </a>
          <Link href="/en" className="bt" lang="en">Recruiter portfolio (EN)</Link>
        </div>
        <p className="prod">
          En production :{" "}
          <Dehors className="lien" href="https://liggeyo.com">
            liggeyo.com
          </Dehors>{" "}
          <Dehors className="lien" href="https://ndimbeul.app">
            ndimbeul.app
          </Dehors>
        </p>
        {/* <a> et non <Link> : la visite 3D n'est chargée que si on l'ouvre */}
        <p className="visite">
          <a className="lien" href="/visite">
            Ou faites la visite en 3D
          </a>
        </p>
      </Guide>

      <main>
        <section className="bande" id="projets" aria-labelledby="titre-projets">
          {/* ancienne adresse de cette partie, gardée pour les liens déjà partagés */}
          <span id="realisations" />
          <div className="large">
            <div className="tete">
              <h2 id="titre-projets">Ce que j’ai construit</h2>
              <p>De vrais produits. Ouvrez-les, essayez-les, puis dites-moi ce que vous en pensez.</p>
            </div>

            <article className="grand" id="liggeyo" style={{ "--fond": "#ffcf9b" } as React.CSSProperties}>
              <Captures cle="liggeyo" nom="Liggeyo Campus" />
              <div>
                <h3>Liggeyo Campus</h3>
                <p className="role">Mon produit. Créateur, depuis 2025.</p>
                <p>
                  Chaque formateur a sa propre école en ligne. L’élève paie par Wave ou Orange Money et envoie sa référence ;
                  le formateur vérifie, puis ouvre le cours.
                </p>
                <details>
                  <summary>Le problème et mon choix</summary>
                  <dl>
                    <dt>Le problème</dt>
                    <dd>Un formateur veut vendre ses cours en ligne et être payé par Wave ou Orange Money.</dd>
                    <dt>Ma décision</dt>
                    <dd>Le paiement mobile plutôt que la carte, et une école propre à chaque formateur, aux données séparées.</dd>
                    <dt>Ce que j’ai fait</dt>
                    <dd>Vidéos, quiz, certificats, suivi des élèves et paiement.</dd>
                    <dt>Avec quoi</dt>
                    <dd>Next.js, React, TypeScript, Supabase.</dd>
                  </dl>
                </details>
                <div className="actions">
                  <Dehors className="bt plein" href="https://liggeyo.com">
                    Ouvrir liggeyo.com
                  </Dehors>
                  <Link className="lien" href="/projects/liggeyo">
                    Étude de cas<span className="lu"> de Liggeyo Campus</span>
                  </Link>
                </div>
              </div>
            </article>

            <article className="grand inv" id="ndimbeul" style={{ "--fond": "#bfd9d3" } as React.CSSProperties}>
              <Captures cle="ndimbeul" nom="NDIMBEUL" />
              <div>
                <h3>NDIMBEUL</h3>
                <p className="role">En équipe. Développeur, 2026.</p>
                <p>
                  Vendre sans stock au Sénégal : le vendeur choisit dans un catalogue prêt, à Dakar le client paie à la
                  livraison, le vendeur garde sa marge.
                </p>
                <details>
                  <summary>Le problème et le choix de l’équipe</summary>
                  <dl>
                    <dt>Le problème</dt>
                    <dd>Un vendeur veut proposer des produits sans avoir de stock à lui.</dd>
                    <dt>Le choix de l’équipe</dt>
                    <dd>Un catalogue prêt à revendre et le paiement à la livraison.</dd>
                  </dl>
                </details>
                <div className="actions">
                  <Dehors className="bt plein" href="https://ndimbeul.app">
                    Ouvrir ndimbeul.app
                  </Dehors>
                  <Link className="lien" href="/projects/ndimbeul">
                    Étude de cas<span className="lu"> de NDIMBEUL</span>
                  </Link>
                </div>
              </div>
            </article>

            <ul className="petits">
              <li id="import">
                <div className="fen" style={{ "--fond": "#8fb3e6" } as React.CSSProperties}>
                  <Image src="/accueil/import.webp" width={624} height={1280} sizes="260px" alt="Calculateur d’ImportManager SN" />
                </div>
                <h3>ImportManager SN</h3>
                <p>Le vrai coût d’un import vers le Sénégal, puis le suivi du stock.</p>
                <a className="lien" href="#essayer">
                  L’essayer ici
                </a>
                <Dehors className="lien" href="https://github.com/LeM2003/importmanager-sn">
                  Code<span className="lu"> d’ImportManager SN</span>
                </Dehors>
              </li>
              <li id="muslim">
                <div className="fen" style={{ "--fond": "#d8b765" } as React.CSSProperties}>
                  <Image src="/accueil/muslim.webp" width={624} height={1280} sizes="260px" alt="Accueil de MuslimApp" />
                </div>
                <h3>MuslimApp</h3>
                <p>Lire et écouter le Coran, retrouver les invocations, compter ses dhikr.</p>
                <Dehors className="lien" href="https://lem2003.github.io/MuslimApp/">
                  Ouvrir l’application
                </Dehors>
                <Dehors className="lien" href="https://github.com/LeM2003/MuslimApp">
                  Code<span className="lu"> de MuslimApp</span>
                </Dehors>
              </li>
              <li id="pos">
                <div className="fen" style={{ "--fond": "#9fc6b4" } as React.CSSProperties}>
                  <Image src="/projets/pos-tel.webp" width={780} height={1600} sizes="260px" alt="Accueil de Personal OS" />
                </div>
                <h3>Personal OS</h3>
                <p>Études, budget et tâches au même endroit.</p>
                <span className="pause">En pause, je le consolide</span>
                <Link className="lien" href="/projects/personal-os-v2">
                  Voir l’étude<span className="lu"> de Personal OS</span>
                </Link>
              </li>
            </ul>

            <div className="autres">
              <h3>Avec d’autres</h3>
              <ul>
                <li>
                  <Link className="lien" href="/projects/daba-email-assistant">
                    DABA, assistant e-mail avec Ibrahima Diouf
                  </Link>
                </li>
                <li>
                  <Link className="lien" href="/projects/mce-senegal">
                    MCE Sénégal, refonte du site avec Auryntix
                  </Link>
                </li>
                <li>
                  <Link className="lien" href="/projects/olele-systems">
                    Olèle Systems, site vitrine
                  </Link>
                </li>
                <li>
                  <Link className="lien" href="/projects/auryntix">
                    Auryntix, site de l’agence
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="essai" id="essayer" aria-labelledby="titre-essai">
          <div className="large">
            <div className="texte">
              <h2 id="titre-essai">Combien vous coûte vraiment un import ?</h2>
              <p>
                Entre le prix du fournisseur et votre boutique, il y a le change, le transitaire et la douane. Changez les
                chiffres : le calcul suit.
              </p>
              <Image className="aide" src="/accueil/montre.webp" width={720} height={960} sizes="330px" alt="" />
            </div>
            <Calculateur />
          </div>
        </section>

        <section className="bande" id="videos" aria-labelledby="titre-videos">
          <div className="large videos">
            <a href={videoAffiche.url} target="_blank" rel="noopener noreferrer">
              <Image src="/accueil/v-dakar.webp" width={432} height={768} sizes="300px" alt="" />
              <span className="lu">
                Vidéo « {videoAffiche.titre} » sur TikTok (nouvel onglet)
              </span>
            </a>
            <div>
              <h2 id="titre-videos">Diouf Builds, en vidéo</h2>
              <p className="chapo">Un outil, une histoire, jusqu’à ce que ce soit clair.</p>
              <ul>
                {videosAccueil.map((v) => (
                  <li key={v.url}>
                    <a href={v.url} target="_blank" rel="noopener noreferrer">
                      {v.titre} <span>{v.duree} s</span>
                      <span className="lu"> (vidéo TikTok, nouvel onglet)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <Dehors className="lien" href={TIKTOK}>
                @mouha.m.10 sur TikTok
              </Dehors>
            </div>
          </div>
        </section>

        <section className="bande sable" id="services" aria-labelledby="titre-services">
          <div className="large">
            <div className="duo">
              <div>
                <h2 id="titre-services">Ce que je peux faire pour vous</h2>
                <p className="chapo">
                  Votre projet détermine le périmètre, les livrables et l’estimation. Sur devis, après étude de votre besoin.
                </p>
                <div className="actions">
                  <a className="bt plein" href={ESTIMATION}>
                    Demander une estimation
                  </a>
                  <Link className="bt" href="/services">
                    Tous les services
                  </Link>
                </div>
              </div>
              <div>
                {offres.map(([titre, detail]) => (
                  <details key={titre}>
                    <summary>{titre}</summary>
                    <p>{detail}</p>
                    <a className="lien" href={ESTIMATION}>
                      Demander une estimation
                    </a>
                  </details>
                ))}
              </div>
            </div>
            <ol className="etapes" aria-label="Comment on travaille ensemble">
              {etapes.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ol>
          </div>
        </section>

        {/* Règle : uniquement des faits vérifiables. Aucun chiffre inventé, aucun témoignage fabriqué. */}
        <section className="bande" id="preuves" aria-labelledby="titre-preuves">
          <div className="large">
            <h2 id="titre-preuves">Valeur, rigueur, expertise</h2>
            <div className="preuves">
              <div>
                <h3>En production</h3>
                <p>
                  Liggeyo Campus, par Liggeyo Groupe, permet à une école de vendre ses formations en ligne, avec un paiement
                  par Wave ou Orange Money.
                </p>
              </div>
              <div>
                <h3>Fait pour tenir dans la durée</h3>
                <p>
                  Plus de 1 300 tests automatisés. Chaque école est isolée des autres. Les contrats, avis et acceptations
                  sont horodatés et tracés. Les limites sont documentées, pas cachées.
                </p>
              </div>
              <div>
                <h3>Produit, données et IA</h3>
                <p>
                  Deuxième sur neuf équipes au bootcamp IA et Machine Learning GalsenAI × Umef Tech Community, avec SénéCare
                  AI.
                </p>
                <Dehors className="lien" href="https://lnkd.in/p/egf2ctnv">
                  Lire le post LinkedIn
                </Dehors>
              </div>
            </div>
          </div>
        </section>

        <section className="moi" id="a-propos" aria-labelledby="titre-apropos">
          <Image
            src="/mouhamadou-diouf.jpg"
            width={600}
            height={600}
            sizes="(max-width: 760px) 100vw, 500px"
            alt="Mouhamadou Diouf en tunique bleu-vert, devant un mur ocre en claustras"
          />
          <div>
            <h2 id="titre-apropos">Et en vrai, c’est moi</h2>
            <dl className="faits">
              <div>
                <dt>Travail</dt>
                <dd>Product Owner chez Auryntix, agence IA et web à Dakar, depuis 2026.</dd>
              </div>
              <div>
                <dt>Études</dt>
                <dd>
                  Master Data Science et IA, Swiss UMEF Dakar, en cours. Licence Statistiques et Informatique Décisionnelle,
                  BEM Dakar, mémoire mention Très Bien.
                </dd>
              </div>
              <div>
                <dt>Outils</dt>
                <dd>Next.js, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, Supabase, Python, Claude, Groq, Gemini.</dd>
              </div>
            </dl>
            <Link className="lien" href="/collaboration">
              Voir tout mon parcours
            </Link>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="titre-contact">
          <div className="large">
            <div className="txt">
              <h2 id="titre-contact">Écrivez-moi</h2>
              <p>Premier échange gratuit. Je réponds sous 24&nbsp;h, depuis Dakar (GMT+0).</p>
              <div className="actions">
                <Dehors className="bt blanc" href={BONJOUR}>
                  Écrire sur WhatsApp
                </Dehors>
                <a className="bt" href={PROJET}>
                  J’ai un projet
                </a>
                <a className="bt" href={RECRUTE}>
                  Je recrute
                </a>
              </div>
              <CopierAdresse email={EMAIL} />
              <div className="liens">
                <Dehors className="lien" href="https://www.linkedin.com/in/mouhamadoudiouf">
                  LinkedIn
                </Dehors>
                <Dehors className="lien" href="https://github.com/LeM2003">
                  GitHub
                </Dehors>
                <Dehors className="lien" href={TIKTOK}>
                  TikTok
                </Dehors>
                <Dehors className="lien" href={X}>
                  X
                </Dehors>
                <a className="lien" href={CV_PDF} target="_blank" rel="noopener">
                  Mon CV (PDF)
                </a>
              </div>
            </div>
            <Image src="/accueil/bravo.webp" width={720} height={960} sizes="(max-width: 760px) 300px, 440px" alt="" />
          </div>
        </section>
      </main>

      <footer>
        <div className="large">
          <span>© {new Date().getFullYear()} Mouhamadou Diouf, Diouf Builds, Dakar</span>
          <nav className="liens" aria-label="Liens secondaires">
            <Link className="lien" href="/collaboration">
              Parcours et CV
            </Link>
            <Link className="lien" href="/now">
              Maintenant
            </Link>
            <Link className="lien" href="/card">
              Carte
            </Link>
            <Link className="lien" href="/lab/rag">
              Lab
            </Link>
            <a className="lien" href="/visite">
              Visite 3D
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
