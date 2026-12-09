# Tushar Agrawal — Portfolio

Personal software engineering portfolio and technical notebook built with [Next.js](https://nextjs.org) (App Router), React 19, TypeScript, Tailwind CSS v4, and Motion.

## Prerequisites

- **Node.js** 20+ (22 LTS recommended)
- **pnpm** 10+

## Getting Started

Install dependencies and start the local development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server (`http://localhost:3000`) |
| `pnpm build` | Create an optimized production build |
| `pnpm start` | Start the production server after `pnpm build` |
| `pnpm lint` | Run ESLint across the repository |
| `pnpm exec next typegen && pnpm exec tsc --noEmit` | Generate Next.js route types and run TypeScript typechecking |
| `pnpm new-post "Post Title"` | Scaffold a new draft Markdown article in `content/blog/` via `scripts/new-post.mjs` |

## Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | `http://localhost:3000` | Canonical base URL used for `metadataBase` and `/rss.xml` |

## Project Structure

- `app/` — App Router pages, layout, Open Graph image generators, RSS feed (`/rss.xml`), web manifest (`/manifest.webmanifest`), and app icons
- `components/` — UI sections, interactive bookshelf/turntable (`Currently`), project showcase (`Projects`), and blog reader components
- `content/blog/` — Markdown articles parsed with `gray-matter`, `remark`, `rehype-pretty-code` (Shiki), and `rehype-katex`
- `lib/` — Structured portfolio data (`projects.ts`, `currently.ts`, `site.ts`), blog loader (`blog.ts`), motion presets (`motion.ts`), and OG helper (`og.tsx`)
- `public/` — Static assets, project screenshots, book covers, `resume.pdf`, `icons/`, and `.well-known/security.txt`
- `scripts/` — Authoring helper (`new-post.mjs`)
