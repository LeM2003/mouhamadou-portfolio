// Le trait : il part de « besoin », devient le cadre, puis l'écran apparaît. Une seule fois.
// Lignes et blocs relevés sur les vraies captures : [genre, x, y, largeur, hauteur]
type Forme = ["b" | "t", number, number, number, number];
export type Vue = "pc" | "tel";
export type Cle = "liggeyo" | "ndimbeul" | "pos";

const CROQUIS: Record<Cle, Record<Vue, Forme[]>> = {
  liggeyo: {
    pc: [["b", 0, 45, 960, 52], ["t", 76, 274, 360, 38], ["t", 76, 322, 283, 38], ["t", 76, 370, 226, 38], ["t", 75, 432, 360, 14], ["t", 75, 453, 340, 14], ["b", 504, 173, 123, 45], ["b", 633, 173, 123, 45], ["b", 762, 173, 123, 45], ["b", 504, 249, 381, 275], ["b", 504, 534, 381, 40]],
    tel: [["b", 0, 60, 390, 76], ["t", 21, 159, 286, 32], ["t", 21, 198, 225, 32], ["t", 21, 237, 180, 32], ["t", 20, 291, 305, 14], ["t", 20, 316, 326, 14], ["t", 20, 342, 230, 14], ["b", 20, 418, 111, 60], ["b", 139, 418, 112, 60], ["b", 259, 418, 111, 60], ["b", 20, 520, 350, 236]],
  },
  ndimbeul: {
    pc: [["b", 96, 12, 768, 44], ["b", 374, 179, 212, 22], ["t", 296, 232, 368, 44], ["t", 346, 288, 272, 40], ["t", 230, 346, 500, 14], ["t", 250, 370, 460, 14], ["b", 280, 428, 235, 39], ["b", 527, 427, 153, 40]],
    tel: [["b", 12, 12, 366, 52], ["b", 54, 161, 282, 30], ["t", 72, 226, 246, 32], ["t", 101, 270, 190, 30], ["t", 39, 324, 312, 14], ["t", 30, 350, 330, 14], ["t", 30, 376, 330, 14], ["b", 24, 517, 342, 52], ["b", 24, 585, 342, 52]],
  },
  pos: {
    pc: [["b", 349, 60, 261, 24], ["t", 232, 108, 498, 38], ["t", 285, 150, 392, 38], ["t", 281, 206, 398, 14], ["t", 284, 230, 392, 14], ["b", 327, 274, 119, 43], ["b", 457, 274, 176, 43], ["b", 255, 407, 450, 82]],
    tel: [["b", 21, 48, 348, 32], ["t", 27, 109, 336, 30], ["t", 45, 140, 300, 30], ["t", 32, 194, 326, 14], ["t", 28, 218, 334, 14], ["b", 115, 296, 160, 57], ["b", 76, 365, 238, 50], ["b", 0, 512, 390, 100]],
  },
};

const NS = "http://www.w3.org/2000/svg";

function creerSvg(classe: string) {
  const s = document.createElementNS(NS, "svg");
  s.setAttribute("class", classe);
  s.setAttribute("aria-hidden", "true");
  return s;
}

function chemin(s: SVGSVGElement, d: string) {
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", d);
  p.setAttribute("pathLength", "1");
  s.appendChild(p);
  return p;
}

function forme([genre, x, y, w, h]: Forme) {
  if (genre === "b") return `M${x} ${y}h${w}v${h}h${-w}z`;
  const n = Math.max(4, Math.round(w / Math.max(26, h)));
  let d = `M${x} ${y + h * 0.6}`;
  for (let i = 1; i <= n * 2; i++) d += `L${(x + (w * i) / (n * 2)).toFixed(1)} ${(y + h * (i % 2 ? 0.25 : 0.75)).toFixed(1)}`;
  return d;
}

function tracer(p: SVGPathElement, duree: number, retard: number) {
  p.style.strokeDasharray = "1 1.1";
  p.animate([{ strokeDashoffset: 1.02 }, { strokeDashoffset: 0 }], {
    duration: duree,
    delay: retard,
    easing: "cubic-bezier(.45,.05,.35,1)",
    fill: "both",
  });
}

/** Prépare le trait. `jouer` le lance, `finir` donne tout de suite l'écran fini et nettoie. */
export function preparerTrait(racine: HTMLElement) {
  let etat: "attend" | "joue" | "fini" = "attend";
  let fil: SVGSVGElement | undefined;
  let croquis: SVGSVGElement | undefined;
  let minuteur: ReturnType<typeof setTimeout> | undefined;
  racine.classList.add("attend");

  function finir() {
    if (etat === "fini") return;
    etat = "fini";
    clearTimeout(minuteur);
    racine.classList.remove("attend", "montre");
    fil?.remove();
    croquis?.remove();
  }

  function jouer() {
    if (etat !== "attend") return;
    const cadre = racine.querySelector<HTMLElement>(".projet:not([hidden]) .cadre");
    const besoin = racine.querySelector(".besoin");
    const large = racine.querySelector(".large");
    const onglet = racine.querySelector(".onglet");
    if (!cadre || !besoin || !large || !onglet) return finir();
    etat = "joue";

    const z = racine.getBoundingClientRect();
    const m = besoin.getBoundingClientRect();
    const c = cadre.getBoundingClientRect();
    const yb = m.bottom - z.top + 1;
    const xg = m.left - z.left - 2;
    const xd = m.right - z.left + 2;
    const x = c.left - z.left;
    const y = c.top - z.top;
    const w = c.width;
    const h = c.height;
    const t = parseFloat(getComputedStyle(large).paddingLeft);
    const g = Math.min(Math.max(5, x - t * 0.55), onglet.getBoundingClientRect().left - z.left - t * 0.55);

    // sous « besoin », le long de la marge, puis tout autour du cadre : un seul trait
    fil = creerSvg("fil");
    const p = chemin(
      fil,
      `M${xd} ${yb - 1}Q${(xg + xd) / 2} ${yb - 4} ${xg} ${yb}C${g + 6} ${yb + 2} ${g} ${yb + 6} ${g} ${yb + 40}V${y - 12}Q${g} ${y} ${g + 12} ${y}H${x + w}v${h}H${x}V${y}`,
    );
    racine.appendChild(fil);
    tracer(p, 950, 0);

    const vue = racine.dataset.vue as Vue;
    const plan = CROQUIS[racine.dataset.projet as Cle][vue];
    const dessin = creerSvg("croquis");
    croquis = dessin;
    dessin.setAttribute("viewBox", vue === "pc" ? "0 0 960 645" : "0 0 390 800");
    dessin.setAttribute("preserveAspectRatio", "xMidYMin slice");
    cadre.appendChild(dessin);
    plan.forEach((r, i) => tracer(chemin(dessin, forme(r)), 260, 760 + (420 * i) / plan.length));

    minuteur = setTimeout(() => {
      racine.classList.add("montre");
      minuteur = setTimeout(finir, 520);
    }, 1480);
  }

  return { jouer, finir, enCours: () => etat === "joue" };
}
