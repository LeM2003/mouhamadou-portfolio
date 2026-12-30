"use client";

import { useEffect, useRef } from "react";
import { BALISAGE } from "./balisage";

/** La scène 3D. Le moteur et three.js ne sont téléchargés qu'à l'ouverture de cette page. */
export function Visite() {
  const racine = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = racine.current;
    if (!el) return;
    let quitte = false;
    let arreter: (() => void) | undefined;
    el.innerHTML = BALISAGE;
    el.classList.add("fige");
    scrollTo(0, 0);
    import("./moteur").then(
      (m) => {
        if (!quitte) arreter = m.demarrer(el);
      },
      () => {
        const etat = el.querySelector("#etat");
        if (etat) etat.innerHTML = 'La visite ne peut pas s’ouvrir ici. <a class="bt plein" href="/">Voir la version rapide</a>';
      },
    );
    return () => {
      quitte = true;
      arreter?.();
      el.innerHTML = "";
    };
  }, []);

  return <div ref={racine} className="visite3d fige" />;
}
