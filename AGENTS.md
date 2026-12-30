<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Économie de contexte

- Ne pas relire un fichier juste après l'avoir édité pour "vérifier" — l'outil d'édition échoue déjà si le changement est invalide.
- Ignorer les fichiers de plus de 100KB (assets, lockfiles) sauf nécessité explicite.
- Ne pas deviner un nom d'API, une version, un flag ou un nom de package sur cette version de Next.js (voir ci-dessus) — vérifier dans `node_modules/next/dist/docs/` ou le code avant d'affirmer.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
