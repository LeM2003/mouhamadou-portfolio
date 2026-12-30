"use client";

import Image from "next/image";
import { useRef } from "react";

type Props = { cle: string; nom: string };

/** Les deux captures d'un projet (ordinateur et téléphone) et leur agrandissement. */
export function Captures({ cle, nom }: Props) {
  const fenetre = useRef<HTMLDialogElement>(null);
  const pc = `/projets/${cle}-pc.webp`;
  const tel = `/projets/${cle}-tel.webp`;
  const altPc = `Accueil de ${nom} sur ordinateur`;
  const altTel = `Accueil de ${nom} sur téléphone`;
  return (
    <div className="vues">
      <Image className="pc" src={pc} width={1920} height={1290} sizes="(max-width: 1000px) 85vw, 700px" alt={altPc} />
      <Image className="tel" src={tel} width={780} height={1600} sizes="(max-width: 1000px) 22vw, 170px" alt={altTel} />
      <button type="button" onClick={() => fenetre.current?.showModal()}>
        Agrandir<span className="lu"> les captures de {nom}</span>
      </button>
      <dialog
        ref={fenetre}
        className="zoom"
        aria-label={`Captures de ${nom}, agrandies`}
        data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <button className="bt" type="button" onClick={() => fenetre.current?.close()}>
          Fermer
        </button>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- pleine taille, chargée seulement à l'ouverture */}
          <img src={pc} width={1920} height={1290} loading="lazy" alt={altPc} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tel} width={780} height={1600} loading="lazy" alt={altTel} />
        </div>
      </dialog>
    </div>
  );
}
