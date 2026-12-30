import Link from "next/link";
import { CommandPaletteTrigger } from "./CommandPaletteTrigger";

export function Nav() {
  return (
    <nav className="print:hidden px-6 md:px-12 lg:px-20 py-3 md:py-5 border-b border-[var(--hairline)]">
      <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
        <Link
          href="/"
          className="inline-flex min-h-11 flex-col justify-center sm:flex-row sm:items-center sm:justify-start sm:gap-3 text-xl md:text-2xl shrink-0"
          aria-label="Mouhamadou Diouf, Diouf Builds : accueil"
        >
          <span className="font-[family-name:var(--font-display)]">Mouhamadou Diouf</span>
          <span className="text-sm font-bold text-[var(--muted)]">Diouf Builds</span>
        </Link>

        <div className="flex items-center justify-between md:justify-end gap-4 md:gap-8 text-base font-bold">
          <CommandPaletteTrigger />
          <Link href="/#projets" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Projets
          </Link>
          <Link href="/services" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Services
          </Link>
          <Link href="/collaboration" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            CV
          </Link>
          <Link href="/#contact" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
