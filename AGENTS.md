<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Revision cards (`content/revision/`)

- A card's file name is the key its review progress is stored under. When renaming a card, add the old name to its `aliases:` frontmatter list so the progress moves with it.
- Scaffold new cards with `pnpm new-card "<Title>"`; its template is the card format. The question goes before the first `## `, and the answer sections follow. Solutions are C++.
- `pnpm check-cards` validates every card (rules in `lib/revision/parse.ts`); run it after adding or editing cards.
- The scheduling, sync-merge and queue rules live in `lib/revision/` with unit tests beside them (`pnpm test`). Cross-device sync setup: `supabase/README.md`.
