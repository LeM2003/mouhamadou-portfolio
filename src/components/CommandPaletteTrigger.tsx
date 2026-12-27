"use client";

/**
 * Bouton "Intent ⌘K" visible dans la nav — déclenche l'ouverture
 * de la <CommandPalette /> en simulant un Cmd+K synthétique.
 *
 * Extrait en Client Component séparé pour que Nav.tsx puisse rester
 * Server Component (best practice Next.js App Router 16).
 */
const CLASSES =
  "hidden md:flex min-h-11 items-center gap-2 font-mono text-sm text-[var(--muted)] hover:text-[var(--accent)] px-2 py-1 border border-[var(--hairline)] hover:border-[var(--accent)] transition-colors";

export function CommandPaletteTrigger({ className = CLASSES }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Chercher dans le site (raccourci Ctrl+K)"
      onClick={() => {
        const event = new KeyboardEvent("keydown", {
          key: "k",
          metaKey: true,
          bubbles: true,
        });
        window.dispatchEvent(event);
      }}
      className={className}
    >
      <span>Chercher</span>
      <kbd>Ctrl K</kbd>
    </button>
  );
}
