import type { CSSProperties } from "react";

// « DIOUF BUILDS » en blocs de claustra : un # = un bloc de 20 x 20.
const DIOUF = ["###..#.####.#..#.####", "#..#.#.#..#.#..#.#...", "#..#.#.#..#.#..#.###.", "#..#.#.#..#.#..#.#...", "###..#.####.####.#..."];
const BUILDS = ["###..#..#.#.#...###..####", "#..#.#..#.#.#...#..#.#...", "###..#..#.#.#...#..#.####", "#..#.#..#.#.#...#..#....#", "###..####.#.###.###..####"];

const UNE_LIGNE = DIOUF.map((l, i) => `${l}...${BUILDS[i]}`);
const DEUX_LIGNES = [...DIOUF, "", ...BUILDS];

function Plan({ plan, classe, largeur, hauteur }: { plan: string[]; classe: string; largeur: number; hauteur: number }) {
  const blocs = plan.flatMap((ligne, j) =>
    [...ligne].flatMap((c, i) => (c === "#" ? [{ x: i * 20, y: j * 20, n: i + (4 - (j % 6)) * 2 }] : [])),
  );
  return (
    <svg className={`mur pose ${classe}`} viewBox={`0 0 ${largeur} ${hauteur}`} role="img" aria-label="Diouf Builds, écrit en blocs de claustra">
      <path fill="#a95c29" d={blocs.map(({ x, y }) => `M${x} ${y}h20l6 6v20h-20l-6-6z`).join("")} />
      {blocs.map(({ x, y, n }) => (
        <use key={`${x}-${y}`} href="#bloc-claustra" x={x} y={y} style={{ "--n": n } as CSSProperties} />
      ))}
    </svg>
  );
}

export function Mur() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <g id="bloc-claustra">
            <path fill="#fce0be" d="M.3.3h19.4v19.4H.3z" />
            <path fill="#6b3214" d="M2.8 2.8h14.4L10 10z" />
            <path fill="#f3b679" d="M17.2 2.8v14.4L10 10z" />
            <path fill="#d08a4e" d="M17.2 17.2H2.8L10 10z" />
            <path fill="#8f4a1f" d="M2.8 17.2V2.8L10 10z" />
            <path fill="#36170a" d="M5 5h10v10H5z" />
          </g>
        </defs>
      </svg>
      <Plan plan={UNE_LIGNE} classe="un" largeur={988} hauteur={108} />
      <Plan plan={DEUX_LIGNES} classe="deux" largeur={507} hauteur={227} />
    </>
  );
}
