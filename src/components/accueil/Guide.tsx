"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cas, lienWhatsApp, type Pose } from "@/data/accueil";

const POSES: Pose[] = ["modele", "explique", "montre", "reflechit", "bravo"];

/**
 * Le haut de l'accueil : le personnage et la question « Qu'est-ce qui vous amène ? ».
 * Les deux partagent le même choix, d'où un seul composant.
 */
export function Guide({ menu, children }: { menu: ReactNode; children: ReactNode }) {
  const [choix, setChoix] = useState<number | null>(null);
  // Les autres dessins ne sont chargés qu'au premier geste vers la question.
  const [tous, setTous] = useState(false);
  const [saut, setSaut] = useState(0);
  const pose = choix === null ? "modele" : cas[choix].pose;
  const reponse = choix === null ? null : cas[choix];

  function choisir(i: number) {
    setTous(true);
    setChoix(i);
    setSaut((n) => n + 1);
    requestAnimationFrame(() => {
      const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("bulle")?.scrollIntoView({ block: "nearest", behavior: calme ? "auto" : "smooth" });
    });
  }

  return (
    <>
      <header className="facade">
        <div className="large">
          {menu}
          <div className="scene">
            <div className="dire">{children}</div>
            <div className="guide">
              <div
                className={`perso${saut ? (saut % 2 ? " saute" : " saute-encore") : ""}`}
                role="img"
                aria-label="Le personnage dessiné de Mouhamadou, qui vous accueille"
              >
                {POSES.filter((p) => p === "modele" || tous).map((p) => (
                  <Image
                    key={p}
                    className={p === pose ? "la" : undefined}
                    src={`/accueil/${p}.webp`}
                    width={720}
                    height={960}
                    sizes="(max-width: 760px) 290px, 430px"
                    priority={p === "modele"}
                    loading={p === "modele" ? undefined : "eager"}
                    alt=""
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="guichet" aria-labelledby="titre-guichet">
        <div className="large">
          <div>
            <h2 id="titre-guichet">Qu’est-ce qui vous amène ?</h2>
            <div className="choix" onPointerEnter={() => setTous(true)} onFocus={() => setTous(true)}>
              {cas.map((c, i) => (
                <button key={c.question} type="button" aria-pressed={choix === i} onClick={() => choisir(i)}>
                  {c.question}
                </button>
              ))}
            </div>
          </div>
          <div className="bulle" id="bulle" aria-live="polite">
            {reponse ? (
              <>
                <p>{reponse.reponse}</p>
                <div className="actions">
                  <a className="lien" href={reponse.voir.href}>
                    {reponse.voir.label}
                  </a>
                  <a className="lien" href={lienWhatsApp(reponse.message)} target="_blank" rel="noopener noreferrer">
                    En parler sur WhatsApp<span className="lu"> (nouvel onglet)</span>
                  </a>
                </div>
              </>
            ) : (
              <p>Bienvenue. Moi, c’est Mouhamadou. Dites-moi ce qui vous amène, je vous montre ce que j’ai déjà fait dans ce sens.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
