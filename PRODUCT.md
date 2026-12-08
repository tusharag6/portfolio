# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Hiring teams (recruiters, hiring managers, engineering leads):** Evaluating Tushar Agrawal for software engineering roles — scanning current experience, shipped projects, technical breadth, résumé, and direct contact details quickly.
- **Engineering peers and technical readers:** Exploring deep technical case studies, implementation architecture, academic paper translations, source repositories, and forthcoming blog notes.

## Product Purpose

A personal software engineering portfolio and technical notebook for Tushar Agrawal (`tusharag6`), a Software Engineer at Capgemini Technology Services India in Bangalore (Aug 2025 – Present) and B.Tech Computer Engineering graduate from Silicon University, Odisha (Dec 2021 – Jun 2025).

It exists to let hiring visitors quickly evaluate real engineering capability and make contact, while giving fellow engineers substantive, low-ego walkthroughs of how projects were designed and implemented. Success means visitors can inspect credible technical proof without noise, open the résumé or source repositories immediately, and reach out directly.

## Positioning

Deep systems craft housed inside a candid personal notebook rather than a template developer résumé.

Instead of generic clone demos or marketing claims, the site pairs paper-to-code and from-scratch builds — such as implementing single- and multi-authority `CP-ABE` (Bethencourt-Sahai-Waters '07 and Lewko-Waters '11) over bilinear pairings in Java 21 / JPBC with hybrid AES envelope encryption, and building `Synapse` from scratch with Yjs CRDTs, Konva, Rough.js, WebSockets, and PostgreSQL — with understated personal context (`Off the clock` reading shelf and listening turntable, a live Bangalore IST clock, and candid authorship).

## Operating Context

- Evaluated asynchronously in desktop and mobile browsers, with light and dark themes persisted locally in `localStorage`.
- Visitors read project breakdowns, inspect project screenshots, open `public/resume.pdf`, copy `tushar.code.inbox@gmail.com` to the clipboard (with `mailto:` fallback), follow external links (`GitHub`, `LinkedIn`, `X`, `Spotify` track links, academic papers), and subscribe via `/rss.xml`.
- Content authoring happens locally via TypeScript data modules (`lib/projects.ts`, `lib/currently.ts`, `lib/site.ts`) and Markdown files in `content/blog/` scaffolded by `pnpm new-post` and gated by `draft: true`.
- Next.js App Router (`next dev`, `next build`, `next start`) with statically generated project and blog routes; `NEXT_PUBLIC_SITE_URL` sets the RSS base URL when deployed (undecided/unset in repository, falling back to `http://localhost:3000`).

## Capabilities and Constraints

- **Implemented routes:** Overview (`/`), project case studies (`/projects/[slug]`), blog archive with tag filtering (`/blog`), blog article reader with heading navigation, syntax highlighting, and KaTeX math (`/blog/[slug]`), static RSS feed (`/rss.xml`), custom 404 route (`app/not-found.tsx`), and dynamic Open Graph images.
- **Static contact boundary:** Contact is strictly copy-to-clipboard email (`tushar.code.inbox@gmail.com`), `/resume.pdf`, and social profile links. There is no contact form, backend API, visitor account system, or analytics/tracking script.
- **Honest WIP and draft boundaries:** `Synapse` is actively in progress with a private repository (no public repo or hosted demo link). The blog currently has `0` published posts (`Publishing soon` state) while drafts remain unpublished.
- **Factual preservation:** Preserve confirmed biography (`Capgemini Technology Services India`, `Software Engineer · Bangalore`, `Aug 2025 - Present`; `Silicon University, Odisha`, `B.Tech in Computer Engineering`, `Dec 2021 - Jun 2025`), project tech inventories, `CP-ABE` teammate attributions (`R Lalith`, `Asif Ali Khan`), and personal `Off the clock` book/track entries.
- **Baseline motion and keyboard behavior:** Preserves `MotionConfig reducedMotion="user"` and keyboard focus indicators across interactive controls; no separate formal accessibility compliance standard is mandated.
- **Undecided facts:** Production deployment domain (`NEXT_PUBLIC_SITE_URL`), publication timing for draft blog posts, and whether or when `Synapse` becomes open-source or gets a live demo URL.

## Brand Commitments

- **Identity:** Tushar Agrawal (`tusharag6`), `ta` monogram mark, and handwritten `Tushar` sign-off.
- **Voice:** Candid, internet-native, understated, and personal — anchored by `"Hello, I'm Tushar. Internet native. Endlessly curious."`, `"Something personal, built by AI, me, and lots of migraine meds."`, and `"Inspired by places across the internet. Here's the code."`.
- **Canonical links & contact:** `tushar.code.inbox@gmail.com`, `https://github.com/tusharag6`, `https://linkedin.com/in/tusharag6`, `https://x.com/tusharag6`, and repository `https://github.com/tusharag6/portfolio`.
- **Personal assets:** Portrait at `public/dp.png` and résumé at `public/resume.pdf`.

## Evidence on Hand

- **`CP-ABE` (`lib/projects.ts`, `public/cp-abe.png`):** Featured open-source project (`https://github.com/Atenamus/cp-abe`) with references to Bethencourt-Sahai-Waters (IEEE S&P 2007) and Lewko-Waters (EUROCRYPT 2011), plus an unpublished draft walkthrough at `content/blog/implementing-cp-abe.md`.
- **`Synapse` (`lib/projects.ts`, `public/synapse.svg`):** Active WIP collaborative whiteboard (Next.js, TypeScript, Konva, Rough.js, Yjs, WebSockets, Drizzle ORM, PostgreSQL, Better Auth); private repository.
- **`Homestead` (`lib/projects.ts`, `public/homestead.jpg`, `public/projects/homestead/*.jpg`):** Mobile accommodation booking app and backend (`https://github.com/tusharag6/homestead`, `https://github.com/tusharag6/homestead-api`) with 9 captured screens.
- **`Stylefusion` (`lib/projects.ts`, `public/stylefusion.png`, `public/projects/stylefusion/*.png`):** MERN men's fashion storefront (`https://github.com/tusharag6/stylefusion`) with 7 captured screens.
- **`Off the clock` (`lib/currently.ts`, `public/books/*.jpg`):** Confirmed reading shelf (`5` books with cover art, years, genres, and selected quotes; updated Dec 2026) and vinyl listening loop (`4` tracks with release notes, durations, and Spotify links).
- **Explicit absences (do not fabricate):** No published blog articles yet (`content/blog/implementing-cp-abe.md` and `content/blog/my-post-title.md` are both `draft: true`); no hosted live-demo URLs for any project; no `Synapse` public repository; no client testimonials, visitor metrics, performance benchmarks, or press quotes.

## Product Principles

- **Show the real mechanism, not résumé buzzwords:** Ground credibility in concrete architecture, paper-to-code implementations, source repositories, and captured screens.
- **Optimize for both quick evaluation and deep inspection:** Keep role context, résumé, email, and project summaries immediate while letting interested engineers drill into full technical write-ups.
- **Never paper over WIP or absence:** Represent private code, unfinished projects, and unpublished blog drafts honestly rather than inventing links, articles, or proof.
- **Keep the footprint lightweight and personal:** Preserve zero-tracking static delivery, direct contact without forms, and authentic personal markers (`Off the clock`, IST clock, candid colophon).
