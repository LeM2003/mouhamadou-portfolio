"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// « DIOUF BUILDS » en blocs de claustra : un # = un bloc de 20 x 20.
const PLAN = [
  "###..#.####.#..#.####....",
  "#..#.#.#..#.#..#.#.......",
  "#..#.#.#..#.#..#.###.....",
  "#..#.#.#..#.#..#.#.......",
  "###..#.####.####.#.......",
  ".........................",
  "###..#..#.#.#...###..####",
  "#..#.#..#.#.#...#..#.#...",
  "###..#..#.#.#...#..#.####",
  "#..#.#..#.#.#...#..#....#",
  "###..####.#.###.###..####",
];

const blocs = PLAN.flatMap((ligne, j) =>
  [...ligne].flatMap((c, i) => (c === "#" ? [{ x: i * 20, y: j * 20, forme: (i + j) % 2 ? "bloc-b" : "bloc-a" }] : [])),
);
const ombre = blocs.map(({ x, y }) => `M${x} ${y}h20l6 6v20h-20l-6-6z`).join("");

export function Mur() {
  const mur = useRef<SVGSVGElement>(null);

  // Le fond des blocs suit la souris, comme devant un vrai mur ajouré.
  useEffect(() => {
    const el = mur.current;
    const zone = el?.closest<HTMLElement>(".ouverture");
    if (!el || !zone) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let image = 0;
    const suivre = (e: PointerEvent) => {
      if (image) return;
      const { clientX, clientY } = e;
      image = requestAnimationFrame(() => {
        image = 0;
        el.style.setProperty("--vx", ((0.5 - clientX / innerWidth) * 2).toFixed(2));
        el.style.setProperty("--vy", ((0.5 - clientY / innerHeight) * 2).toFixed(2));
      });
    };
    zone.addEventListener("pointermove", suivre, { passive: true });
    return () => {
      cancelAnimationFrame(image);
      zone.removeEventListener("pointermove", suivre);
    };
  }, []);

  return (
    <svg ref={mur} className="mur" viewBox="0 0 507 227" role="img" aria-label="Diouf Builds, écrit en blocs de claustra">
      <defs>
        <g id="bloc">
          <path fill="#fce0be" d="M.3.3h19.4v19.4H.3z" />
          <path fill="#6b3214" d="M2.8 2.8h14.4L10 10z" />
          <path fill="#f3b679" d="M17.2 2.8v14.4L10 10z" />
          <path fill="#d08a4e" d="M17.2 17.2H2.8L10 10z" />
          <path fill="#8f4a1f" d="M2.8 17.2V2.8L10 10z" />
          <path className="mur-creux" fill="#36170a" d="M5 5h10v10H5z" />
        </g>
        <symbol id="bloc-a" viewBox="0 0 20 20" width="20" height="20">
          <use href="#bloc" style={{ "--sens": -1.1 } as CSSProperties} />
        </symbol>
        <symbol id="bloc-b" viewBox="0 0 20 20" width="20" height="20">
          <use href="#bloc" style={{ "--sens": 1.1 } as CSSProperties} />
        </symbol>
      </defs>
      <path className="ombre" d={ombre} />
      {blocs.map(({ x, y, forme }) => (
        <use key={`${x}-${y}`} href={`#${forme}`} x={x} y={y} />
      ))}
    </svg>
  );
}
