"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { projetsAccueil, WHATSAPP } from "@/data/accueil";
import { preparerTrait, type Cle, type Vue } from "./trait";

const VUES: { cle: Vue; nom: string; ecran: string; w: number; h: number }[] = [
  { cle: "pc", nom: "Ordinateur", ecran: "ordinateur", w: 1920, h: 1290 },
  { cle: "tel", nom: "Téléphone", ecran: "téléphone", w: 780, h: 1600 },
];

const estCle = (s: string): s is Cle => projetsAccueil.some((p) => p.cle === s);

export function Explorateur({ children }: { children?: ReactNode }) {
  const racine = useRef<HTMLElement>(null);
  const grand = useRef<HTMLDialogElement>(null);
  const defile = useRef<HTMLDivElement>(null);
  const [cle, setCle] = useState<Cle>("liggeyo");
  const [vue, setVue] = useState<Vue>("tel");
  const projet = projetsAccueil.find((p) => p.cle === cle)!;
  const ecran = VUES.find((v) => v.cle === vue)!;

  // Au départ : la vue du bon appareil, et le projet demandé dans l'adresse (/#ndimbeul).
  useEffect(() => {
    const lireAdresse = () => {
      const demande = location.hash.slice(1);
      if (!estCle(demande)) return;
      setCle(demande);
      racine.current?.scrollIntoView();
    };
    if (matchMedia("(min-width:560px)").matches) setVue("pc");
    lireAdresse();
    addEventListener("hashchange", lireAdresse);
    return () => removeEventListener("hashchange", lireAdresse);
  }, []);

  // Le trait joue quand la capture arrive à l'écran ; le moindre geste donne l'écran fini.
  useEffect(() => {
    const el = racine.current;
    if (!el || !("IntersectionObserver" in window)) {
      el?.classList.add("pret");
      return;
    }
    const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trait = calme ? null : preparerTrait(el);

    const oeil = new IntersectionObserver(
      (vus) => {
        if (!vus.some((v) => v.isIntersecting)) return;
        oeil.disconnect();
        trait?.jouer();
        el.classList.add("pret");
        // les autres captures, dans la même taille d'écran seulement
        projetsAccueil.forEach((p) => (new Image().src = `/projets/${p.cle}-${el.dataset.vue}.webp`));
      },
      { threshold: 0.3 },
    );
    el.querySelectorAll(".cadre").forEach((c) => oeil.observe(c));

    const finir = () => trait?.finir();
    const siEnCours = () => {
      if (trait?.enCours()) trait.finir();
    };
    const gestes = ["click", "keydown", "focusin"] as const;
    gestes.forEach((n) => el.addEventListener(n, finir, true));
    addEventListener("resize", siEnCours);
    addEventListener("beforeprint", finir);
    return () => {
      oeil.disconnect();
      finir();
      gestes.forEach((n) => el.removeEventListener(n, finir, true));
      removeEventListener("resize", siEnCours);
      removeEventListener("beforeprint", finir);
    };
  }, []);

  function ouvrir(c: Cle) {
    setCle(c);
    history.replaceState(history.state, "", `#${c}`);
  }

  function auClavier(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const n = projetsAccueil.length;
    const cible = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
    if (cible === undefined) return;
    e.preventDefault();
    const suivant = projetsAccueil[(cible + n) % n].cle;
    ouvrir(suivant);
    document.getElementById(`o-${suivant}`)?.focus();
  }

  function agrandir() {
    grand.current?.showModal();
    const d = defile.current;
    d?.scrollTo((d.scrollWidth - d.clientWidth) / 2, 0);
  }

  return (
    <section ref={racine} id="projets" className="explorateur" data-vue={vue} data-projet={cle} aria-labelledby="titre-projets">
      {/* ancienne adresse de cette partie, gardée pour les liens déjà partagés */}
      <span id="realisations" />
      {/* cibles des liens « votre besoin » : le navigateur y revient même si l'adresse n'a pas changé */}
      {projetsAccueil.map((p) => (
        <span key={p.cle} id={p.cle} />
      ))}
      <div className="tete large">
        <h2 id="titre-projets">
          Du{" "}
          <span className="besoin">
            besoin
            <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
              <path d="M1 6Q50 2 99 5" />
            </svg>
          </span>{" "}
          à la mise en ligne
        </h2>
      </div>

      <div className="onglets large" role="tablist" aria-label="Choisir un projet">
        {projetsAccueil.map((p, i) => (
          <button
            key={p.cle}
            className="onglet"
            type="button"
            role="tab"
            id={`o-${p.cle}`}
            aria-controls={`p-${p.cle}`}
            aria-selected={p.cle === cle}
            tabIndex={p.cle === cle ? 0 : -1}
            onClick={() => ouvrir(p.cle)}
            onKeyDown={(e) => auClavier(e, i)}
          >
            <b>{p.nom}</b>
            <span>{p.court}</span>
          </button>
        ))}
      </div>

      <div className="scene">
        <div className="large">
          <div className="mesure">
            <div className="reglage">
              <div className="vues" role="radiogroup" aria-label="Taille d’écran de la capture">
                {VUES.map((v) => (
                  <label key={v.cle}>
                    <input type="radio" name="vue" value={v.cle} checked={v.cle === vue} onChange={() => setVue(v.cle)} />
                    {v.nom}
                  </label>
                ))}
              </div>
              <a className="site" href={`https://${projet.site}`} target="_blank" rel="noopener noreferrer">
                <span>
                  <span className="ouvre">Ouvrir </span>
                  {projet.site}
                  <span className="lu"> (nouvel onglet)</span>
                </span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 11 11 3M4.5 3H11v6.5" />
                </svg>
              </a>
            </div>

            {projetsAccueil.map((p) => (
              <article key={p.cle} className="projet" id={`p-${p.cle}`} role="tabpanel" aria-labelledby={`o-${p.cle}`} hidden={p.cle !== cle}>
                <figure>
                  <button className="cadre" type="button" aria-label={`Agrandir la capture de ${p.nom}`} onClick={agrandir}>
                    {VUES.map((v) => (
                      // eslint-disable-next-line @next/next/no-img-element -- captures déjà compressées à la bonne taille
                      <img
                        key={v.cle}
                        className={`i-${v.cle}`}
                        src={`/projets/${p.cle}-${v.cle}.webp`}
                        width={v.w}
                        height={v.h}
                        loading="lazy"
                        alt={`Accueil de ${p.nom} sur ${v.ecran} : ${p.accroche}`}
                      />
                    ))}
                    {VUES.map((v) => (
                      <svg
                        key={v.cle}
                        className={`preuve s-${v.cle}`}
                        viewBox={v.cle === "pc" ? "0 0 960 645" : "0 0 390 800"}
                        preserveAspectRatio="xMidYMin slice"
                        aria-hidden="true"
                      >
                        <path d={p.preuve[v.cle]} pathLength={1} />
                      </svg>
                    ))}
                    <span className="agrandir" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 2h5v5M7 16H2v-5M16 2l-6 6M2 16l6-6" />
                      </svg>
                    </span>
                  </button>
                  <figcaption>{p.preuve.legende}</figcaption>
                </figure>
                <div className="fiche">
                  <h3>{p.titre}</h3>
                  <p className="role">{p.role}</p>
                  <dl>
                    <div>
                      <dt>Le problème</dt>
                      <dd>{p.probleme}</dd>
                    </div>
                    <div>
                      <dt>{p.decisionTitre}</dt>
                      <dd>{p.decision}</dd>
                    </div>
                    <div>
                      <dt>Le résultat</dt>
                      <dd>{p.resultat}</dd>
                    </div>
                  </dl>
                  {p.avec && <p className="avec">Avec {p.avec}</p>}
                  <a
                    className="bouton ecrire"
                    href={`${WHATSAPP}?text=${encodeURIComponent(p.contact.message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {p.contact.bouton}
                    <span className="lu"> (ouvre WhatsApp dans un nouvel onglet)</span>
                  </a>
                  <p className="note">WhatsApp s’ouvre avec un brouillon. Vous le relisez avant d’envoyer.</p>
                  <Link className="etude" href={p.fiche}>
                    Voir {p.nom} en détail
                  </Link>
                </div>
              </article>
            ))}
            {children}
          </div>
        </div>
      </div>

      <dialog ref={grand} aria-labelledby="grand-titre">
        <div className="haut">
          <p id="grand-titre">
            {projet.nom}, version {ecran.ecran}
          </p>
          <button className="bouton plein" type="button" onClick={() => grand.current?.close()}>
            Fermer
          </button>
        </div>
        <div ref={defile} className="defile" data-lenis-prevent tabIndex={0} role="region" aria-label="Capture agrandie, à faire défiler">
          {/* eslint-disable-next-line @next/next/no-img-element -- même fichier que la capture */}
          <img className={vue} src={`/projets/${cle}-${vue}.webp`} width={ecran.w} height={ecran.h} loading="lazy" alt={`Accueil de ${projet.nom} sur ${ecran.ecran}`} />
        </div>
      </dialog>
    </section>
  );
}
