"use client";

import { useEffect, useRef, useState } from "react";

/** L'adresse e-mail, avec un bouton pour la copier quand on n'a pas d'application e-mail. */
export function CopierAdresse({ email }: { email: string }) {
  const lien = useRef<HTMLAnchorElement>(null);
  const [etat, setEtat] = useState("");

  useEffect(() => {
    if (!etat) return;
    const t = setTimeout(() => setEtat(""), 2500);
    return () => clearTimeout(t);
  }, [etat]);

  async function copier() {
    try {
      await navigator.clipboard.writeText(email);
      setEtat("Adresse copiée");
    } catch {
      const choix = getSelection();
      if (lien.current) choix?.selectAllChildren(lien.current);
      setEtat("Adresse sélectionnée");
    }
  }

  return (
    <>
      <div className="courriel">
        <a ref={lien} className="adresse" href={`mailto:${email}`}>
          {email}
        </a>
        <button className="bouton" type="button" onClick={copier}>
          {etat || "Copier l’adresse"}
        </button>
      </div>
      <p className="lu" role="status">
        {etat}
      </p>
    </>
  );
}
