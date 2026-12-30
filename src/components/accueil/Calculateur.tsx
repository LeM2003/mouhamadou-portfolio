"use client";

import { useState } from "react";

// Même calcul qu'ImportManager SN.
const DEVISES = { $: { nom: "dollar", taux: "610" }, "¥": { nom: "yuan", taux: "85" }, "€": { nom: "euro", taux: "655,957" } } as const;
type Devise = keyof typeof DEVISES;

const nombre = (s: string) => {
  const v = parseFloat(s.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(v) && v > 0 ? v : 0;
};
const francs = (v: number) => `${Math.round(v).toLocaleString("fr-FR")} F`;

export function Calculateur() {
  const [devise, setDevise] = useState<Devise>("$");
  const [c, setC] = useState({ prix: "2,5", qte: "100", taux: "610", poids: "10", kg: "2500", frais: "1500", marge: "35" });

  const champ = (cle: keyof typeof c, libelle: string, mode: "decimal" | "numeric" = "decimal") => (
    <label>
      {libelle}
      <input inputMode={mode} value={c[cle]} onChange={(e) => setC({ ...c, [cle]: e.target.value })} />
    </label>
  );

  const qte = Math.floor(nombre(c.qte));
  const taux = nombre(c.taux);
  const total = nombre(c.prix) * qte * taux + nombre(c.poids) * nombre(c.kg) + nombre(c.frais);
  const piece = total / qte;
  const marge = nombre(c.marge) / 100;
  const ok = qte > 0 && taux > 0;

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()}>
      <div className="champs">
        {champ("prix", "Prix à l’unité")}
        <label>
          Devise
          <select
            value={devise}
            onChange={(e) => {
              const d = e.target.value as Devise;
              setDevise(d);
              setC({ ...c, taux: DEVISES[d].taux });
            }}
          >
            <option value="$">Dollar</option>
            <option value="¥">Yuan</option>
            <option value="€">Euro</option>
          </select>
        </label>
        {champ("qte", "Quantité", "numeric")}
        {champ("taux", `1 ${DEVISES[devise].nom} en FCFA`)}
        {champ("poids", "Poids du colis (kg)")}
        {champ("kg", "Transitaire, par kg (FCFA)")}
        {champ("frais", "Douane et autres frais (FCFA)")}
        {champ("marge", "Marge voulue (%)")}
      </div>
      <div className="res" aria-live="polite">
        <div>
          <span>Coût par pièce</span>
          <b>{ok ? francs(piece) : "—"}</b>
        </div>
        <div>
          <span>Prix de vente</span>
          <b>{ok ? francs(piece * (1 + marge)) : "—"}</b>
        </div>
        <div>
          <span>Bénéfice total</span>
          <b>{ok ? francs(total * marge) : "—"}</b>
        </div>
      </div>
      <p className="note">Chiffres d’exemple : mettez votre taux du jour et vos vrais frais. Rien n’est envoyé.</p>
      <div className="actions">
        <a className="bt plein" href="https://lem2003.github.io/importmanager-sn/" target="_blank" rel="noopener noreferrer">
          Ouvrir la version complète<span className="lu"> (nouvel onglet)</span>
        </a>
      </div>
    </form>
  );
}
