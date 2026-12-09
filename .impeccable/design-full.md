---
name: Tushar Agrawal Portfolio
description: Quiet, candid engineering portfolio blending deep technical case studies with a personal nightstand notebook.
colors:
  champagne-gold: "#efd395"
  champagne-gold-hover: "#f5dfa9"
  deep-ink: "#020617"
  deep-ink-hover: "#1d293d"
  daylight-paper: "#f8fafc"
  crisp-white: "#ffffff"
  slate-wash: "#f1f5f9"
  slate-prose: "#314158"
  slate-body: "#45556c"
  slate-muted: "#62748e"
  slate-subtle: "#90a1b9"
  hairline-mist: "#e2e8f0"
  hairline-steel: "#cad5e2"
  lampblack: "#131313"
  smoked-stone: "#1b1b1a"
  charcoal-slate: "#262625"
  warm-bone: "#f2efe8"
  parchment-ash: "#c7c4bc"
  pewter-muted: "#a4a4a4"
  ash-subtle: "#92908c"
  umber-hairline: "#4b4a48"
  obsidian-scrim: "#0c0c0c"
  amber-tint: "#fffbeb"
  amber-ink: "#973c00"
typography:
  display:
    fontFamily: "Saans, system-ui, -apple-system, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.11
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Saans, system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Saans, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Saans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: "0.04em"
  caption:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: "0.02em"
  micro:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.625rem"
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: "0.04em"
  subhead:
    fontFamily: "Saans, system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.015em"
  signature:
    fontFamily: "Satisfy, cursive"
    fontSize: "2.125rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "10px"
  xl: "12px"
  2xl: "16px"
  pill: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "56px"
components:
  button-primary-light:
    backgroundColor: "{colors.deep-ink}"
    textColor: "{colors.crisp-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-primary-light-hover:
    backgroundColor: "{colors.deep-ink-hover}"
  button-primary-dark:
    backgroundColor: "{colors.champagne-gold}"
    textColor: "{colors.lampblack}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-primary-dark-hover:
    backgroundColor: "{colors.champagne-gold-hover}"
  button-secondary-light:
    backgroundColor: "{colors.crisp-white}"
    textColor: "{colors.slate-prose}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  button-secondary-dark:
    backgroundColor: "{colors.smoked-stone}"
    textColor: "{colors.warm-bone}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  card-light:
    backgroundColor: "{colors.crisp-white}"
    textColor: "{colors.deep-ink}"
    rounded: "{rounded.2xl}"
    padding: "24px 32px"
  card-dark:
    backgroundColor: "{colors.charcoal-slate}"
    textColor: "{colors.warm-bone}"
    rounded: "{rounded.2xl}"
    padding: "24px 32px"
  chip-light:
    backgroundColor: "{colors.slate-wash}"
    textColor: "{colors.slate-body}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 10px"
  chip-dark:
    backgroundColor: "{colors.charcoal-slate}"
    textColor: "{colors.parchment-ash}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 10px"
---

# Design System: Tushar Agrawal Portfolio

## Overview

**Creative North Star: "The Nightstand Notebook"**

The portfolio pairs the clarity of an engineering specification with the candor of a personal notebook. At rest, pages read like quiet, unhurried editorial sheets — generous vertical breathing room, crisp sans-serif headings, and monospace annotations that index projects, dates, and stacks without shouting.

Its visual world shifts deliberately between two modes: Daylight Paper (#f8fafc) anchored by Deep Ink (#020617) for sharp daytime reading, and a warm Lampblack (#131313) night studio lit by a subtle overhead radial wash and restrained Champagne Gold (#efd395) highlights. Every surface stays calm and legible so working artifacts, case-study diagrams, and code snippets carry the visual weight.

We explicitly reject loud neon gradients, heavy SaaS bento-grid chrome, decorative stock illustrations, and deep ambient drop shadows. Personality lives instead in tactile micro-craft: spring-driven pill switches, a fanned 4-card hover tray on compact project rows, and a stroke-masked handwritten signature above a live Bangalore IST clock.

**Key Characteristics:**
- Single-column editorial measure (896px max width) balanced with asymmetric 1/3 + 2/3 section grids
- Dual theme polarity pairing monochrome slate ink in daylight with Lampblack (#131313) and Champagne Gold (#efd395) at night
- Tonal layering and 1px hairline borders instead of heavy elevation shadows
- Saans for editorial display and prose, JetBrains Mono exclusively for controls, metadata, and tags, and Satisfy reserved for the footer signature
- Spring-weighted pill switchers and reduced-motion-safe editorial transitions

## Colors

A restrained single-accent system that shifts polarity from crisp monochrome slate in daylight to warm charcoal and Champagne Gold at night.

### Primary
- **Champagne Gold** (#efd395): Dark-mode spotlight accent used for primary CTA fills (`Copy my email`, `Read more`, `View source`, `Back home`), active pill controls (`ThemeToggle`, view switcher, tag filter), uppercase section kickers, hover link text, reading-progress hairline, and focus-visible rings.
- **Champagne Gold Hover** (#f5dfa9): Hover state fill on dark-mode primary pill buttons.
- **Deep Ink** (#020617): Light-mode primary CTA fill, display/section headings, active navigation hover, reading-progress bar, and focus-visible outlines.
- **Deep Ink Hover** (#1d293d): Hover state fill on light-mode primary pill buttons.

### Neutral
- **Daylight Paper** (#f8fafc): Light-mode root page canvas and SVG cutout stop color.
- **Crisp White** (#ffffff): Light-mode elevated card background, secondary button surface, and media frame backdrop.
- **Slate Wash** (#f1f5f9): Light-mode recessed preview frames, segmented toggle track, tech chips, and status pill fills.
- **Slate Prose** (#314158): Light-mode long-form article copy, secondary button text, and case-study narrative paragraphs.
- **Slate Body** (#45556c): Light-mode card descriptions, hero intro text, and metadata chips.
- **Slate Muted** (#62748e): Light-mode navigation links, subtitles, dates, and muted controls.
- **Slate Subtle** (#90a1b9): Light-mode section indices, subtle timestamps, and inactive icons.
- **Hairline Mist** (#e2e8f0): Light-mode `1px` card borders, row dividers, and portrait rings.
- **Hairline Steel** (#cad5e2): Light-mode secondary button borders, dashed empty-state borders, and footer rule gradients.
- **Lampblack** (#131313): Dark-mode root page canvas paired with a faint top radial spotlight (`rgba(239, 211, 149, 0.08)`).
- **Smoked Stone** (#1b1b1a): Dark-mode recessed preview wells, secondary outline buttons, toggle tracks, and empty-state blocks.
- **Charcoal Slate** (#262625): Dark-mode elevated cards, hovered project rows, inline code blocks, active toggle pills, and lightbox buttons.
- **Warm Bone** (#f2efe8): Dark-mode display headings, primary titles, footer signature text, and active pill text.
- **Parchment Ash** (#c7c4bc): Dark-mode blog prose, case-study copy, and technology tag labels.
- **Pewter Muted** (#a4a4a4): Dark-mode navigation links, descriptions, and secondary metadata.
- **Ash Subtle** (#92908c): Dark-mode timestamps, list indices, colophon text, and inactive control icons.
- **Umber Hairline** (#4b4a48): Dark-mode `1px` structural borders, dashed frames, and rule dividers (modulated at `45%`–`80%` opacity).
- **Obsidian Scrim** (#0c0c0c): Full-screen lightbox modal backdrop rendered at `90%` opacity with backdrop blur.
- **Contextual Status & Badge Tints:** Light-mode active/reading status pills pair **Amber Tint** (#fffbeb) with **Amber Ink** (#973c00) and subtle amber rings; dark mode maps those same status badges back to Champagne Gold at `12%` fill and `35%` border opacity. Compact project list icons also carry soft semantic tints per project (`sky`, `violet`, `amber`, `emerald`), while technology stack icons preserve vendor brand marks.

### Named Rules
**The One-Accent Night Rule.** Champagne Gold (#efd395) is reserved strictly for dark mode — primary CTAs, active pill states, uppercase section kickers, focus rings, and subtle top radial light — on <=10% of any view. Light mode remains crisp monochrome Deep Ink (#020617) and slate neutrals.

**The Warmth Parity Rule.** Dark mode never uses pure black (#000000) or cool blue-grays. Backgrounds, borders, and type stay anchored in warm charcoal (#131313, #1b1b1a, #262625, #4b4a48) and Warm Bone (#f2efe8) so light-to-dark switching preserves editorial warmth.

## Typography

**Display Font:** Saans (self-hosted `app/saans-font.woff2`, fallback `system-ui, -apple-system, sans-serif`)
**Body Font:** Saans (self-hosted `app/saans-font.woff2`, fallback `system-ui, -apple-system, sans-serif`)
**Label/Mono Font:** JetBrains Mono (`--font-monospace`, fallback `ui-monospace, SFMono-Regular, monospace`)
**Signature Font:** Satisfy (`--font-signature`, weight `400`, footer sign-off only)

**Character:** Saans brings restrained geometric warmth and tight headline tracking (`-0.025em`), while JetBrains Mono anchors navigation, indices, and pills in crisp technical precision; Satisfy adds one unmistakable human pen-stroke at the close of the page.

### Hierarchy
- **Display** (`600` semibold, `1.875rem` / `30px` mobile to `2.25rem` / `36px` desktop, `1.11` line-height, `-0.025em` tracking): Hero greeting (`Hello, I'm Tushar.`), project case-study titles, blog index heading, and 404 title.
- **Headline** (`600` semibold, `1.5rem` / `24px`, `1.33` line-height, `-0.025em` tracking): Top-level section headings (`Projects`, `Technical stack`, `Background`, `Blog`, `Off the clock`), featured project title, and blog `h2` headings.
- **Title** (`500`–`600` medium/semibold, `1rem`–`1.25rem` / `16px–20px`, `1.35–1.45` line-height, `-0.015em` tracking): Subheadings (`1.25rem`–`1.5rem` hero subtitle in `400` weight), compact project card titles (`1.125rem` / `18px`), experience/book/track titles (`1rem` / `16px`).
- **Body** (`400` regular, `1rem` / `16px` standard and `1.125rem` / `18px` hero lead, `1.625` line-height, `0em` tracking): Hero bio, case-study write-ups, and blog prose (constrained to `672px`–`768px` width for comfortable `65–75ch` reading measure); supporting descriptions step down to `0.875rem` (`14px`).
- **Label** (`500` medium or `400` regular, `0.625rem`–`0.75rem` / `10px–12px`, `1.33` line-height, `+0.04em` to `+0.05em` uppercase tracking on kickers): Mono buttons, nav items, timestamps, reading times, table-of-contents header, tech tags, and `01 - 04` tabular indices.

### Named Rules
**The Mono-For-Chrome Rule.** JetBrains Mono is restricted to navigation links, pill actions, timestamps, section indices (01 - 04), uppercase tracking kickers, and technical tags. Never set body paragraphs or project narratives in monospace.

**The Single-Signature Rule.** Satisfy cursive appears only once across the entire site — as the animated handwritten "Tushar" sign-off in the footer — never in hero headings, nav marks, or pull quotes.

## Layout

All pages live inside a single centered editorial shell (`896px` max width) with responsive horizontal padding (`24px` mobile `<640px`, `40px` at `>=640px`). Primary home sections sit directly on the canvas rather than inside outer page cards, separated by consistent `112px` (`56px` bottom padding plus `56px` bottom margin) vertical breathing room.

- **Asymmetric 1/3 + 2/3 Editorial Split (`>=768px`):** Used for Background, Blog, and the default case-study layout (`3` equal tracks on desktop, `24px`–`40px` gap) where the side column holds section framing, metadata, and stack chips while the `2/3` track carries lists and narrative prose. Project details include a desktop toggle switching to full-width reading mode.
- **Featured + 3-Up Showcase Grid (`Projects`):** Leads with a full-width featured project card (`16:9` preview above split metadata and CTA footer), followed by a 3-column grid (`24px` gap) on desktop (`>=768px`) that stacks into one column on smaller viewports.
- **Balanced 2-Column Split (`Off the clock`) & Responsive Tool Grid (`Technical stack`):** `Off the clock` (`#currently`) splits the interactive bookshelf (`On the shelf`) and vinyl turntable (`On loop`) into two equal-height cards (`2` columns at `>=768px`, `40px`–`48px` gap); `Technical stack` steps from `3` columns on mobile to `4` (`>=640px`) and `6` (`>=768px`).
- **Long-Form Reader (`BlogPostPage`):** Uses `768px` max width standalone, or expands at `>=1024px` into a flexible article track paired with a `208px` sticky right-hand table of contents (`40px` gap) whenever an article has `>=2` headings.
- **Motion Grammar (`lib/motion.ts`):** Section entrances glide upward `12px` (`0.42s`, `EASE_FLUID: [0.22, 1, 0.36, 1]`), list/chip sequences stagger by `30ms`–`60ms`, expandable containers glide with `EASE_SMOOTH: [0.32, 0.72, 0, 1]`, and `MotionConfig reducedMotion="user"` disables non-essential displacement when system preference asks for reduced motion.

## Elevation & Depth

Surfaces are tonal-layered and flat at rest: depth is established by `1px` hairline borders and deliberate luminance steps rather than heavy drop shadows. In light mode, crisp white cards (`#ffffff`) and washed media wells (`#f1f5f9`) sit calmly on Daylight Paper (`#f8fafc`); in dark mode, surfaces rise in measured tonal increments from Lampblack (`#131313`) through Smoked Stone (`#1b1b1a`) to Charcoal Slate (`#262625`) with subtle top-edge inset highlights (`rgba(239, 211, 149, 0.08–0.12)`) and an ambient overhead radial spotlight (`rgba(239, 211, 149, 0.08)`).

### Shadow Vocabulary
- **Micro Edge Lift** (`box-shadow: 0 1px rgb(0 0 0 / 0.05)`): Active theme toggle pill thumb in light mode, list-view icon badges, and code blocks.
- **Restrained Card & Frame Whisper** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)` to `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): Hero portrait, active project list rows, screenshot thumbnails, and the `16:9` media preview frame.
- **Dark Top-Edge Rim Highlight** (`box-shadow: inset 0 1px 0 rgba(239, 211, 149, 0.08)` to `0.12` opacity): Replaces dark drop shadows at rest on project cards, paper links, and the dark theme toggle active thumb.
- **Interactive Hover Lift** (`box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` light / `0 12px 32px rgba(0, 0, 0, 0.45)` dark): Applied dynamically on card hover, active project list rows, and fanned hover preview cards.
- **Modal Lightbox Depth** (`box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)` over `rgba(12, 12, 12, 0.9)` with `8px` backdrop blur): Reserved solely for the full-screen lightbox modal stage.

### Named Rules
**The Flat-By-Default Rule.** Containers sit flat at rest inside 1px hairline borders and tonal surface steps. Ambient drop shadows appear only on pointer hover, active hover-fan cards, or modal lightbox overlays.

**The Tonal-Step Rule.** In dark mode, separate hierarchy by stepping luminance cleanly between Lampblack (#131313) ground, Smoked Stone (#1b1b1a) recessed media wells, and Charcoal Slate (#262625) elevated cards with a 1px inset top highlight rather than heavy dark drop shadows.

## Shapes

The form language follows a strict concentric radius hierarchy paired with open hairline dividers:

- **Full Pills (`9999px` radius):** All primary and secondary action buttons, theme capsule, segmented tag filters, status badges (`Featured`, `Active`, `Reading`, `Read`), and circular icon controls (theme thumbs, gallery chevron steppers, lightbox close/prev/next buttons).
- **Primary Containers (`16px` radius):** Hero portrait, featured project card, media preview and gallery outer containers, and expanded project list rows.
- **Inner Frames & Secondary Cards (`12px` radius):** Secondary 3-up project cards, nested screenshot frames (`12px` inside `16px` frames), list-view icon tiles (`44px x 44px`), blog code blocks, and dashed empty-state containers.
- **Micro-Tags & Segmented Thumbs (`4px`–`6px` radius):** Technology stack chips, article tags, inline code spans, code copy button, and List/Grid view switcher buttons inside an `8px`-radius capsule.
- **Hairline Lists (`1px` dividers):** `Background` and `Blog` rows use open horizontal hairline dividers (`Hairline Mist` in light mode / `Umber Hairline` at `55%` opacity in dark mode) with no outer card border so editorial lists stay airy.

## Components

Components feel tactile and restrained — pill buttons, spring-driven segmented switchers, and crisp `1px` borders with deliberate micro-motion (`ProjectHoverFan`, animated signature) rather than loud chrome.

### Buttons
- **Shape:** Full pill (`9999px` radius) for text buttons; circular (`9999px` radius, `32px`–`40px` square) for media/lightbox icon controls.
- **Primary:** High-contrast mono pill (`12px` `JetBrains Mono` `500`, `10px 20px` padding on hero/404 CTAs or `8px 16px` on project card CTAs). Light mode sets Deep Ink (`#020617`) background with Crisp White (`#ffffff`) text; dark mode sets Champagne Gold (`#efd395`) background with Lampblack (`#131313`) text.
- **Hover / Focus:** Background shifts to Deep Ink Hover (`#1d293d`) or Champagne Gold Hover (`#f5dfa9`), icons nudge `2px` along reading/diagonal vectors, click scales gently (`scale: 0.97`), and keyboard focus draws a `2px` offset ring (`#020617` light / `#efd395` dark).
- **Secondary / Outline:** Crisp White (`#ffffff`) or Smoked Stone (`#1b1b1a`) fill with a `1px` Hairline Steel (`#cad5e2`) or Umber Hairline (`#4b4a48` at `80%`) border and `8px 16px` or `10px 16px` padding (e.g., `View résumé`, `Full width` layout toggle, `Backend API`).

### Chips
- **Technology & Tag Chips:** Compact `JetBrains Mono` (`11px`–`12px`) badges with `4px`–`6px` corners, Slate Wash (`#f1f5f9`) or Charcoal Slate (`#262625`) fills, and hairline borders in dark mode (`#4b4a48` at `60%`).
- **Status Pills (`Active`, `Featured`, `Reading`, `Read`):** Full-pill (`9999px`) mono badges (`10px`–`11px`). Active/Reading items pair Amber Tint (`#fffbeb`) + Amber Ink (`#973c00`) in light mode with translucent Champagne Gold (`12%` fill, `35%` ring) in dark mode; inactive/Read items fall back to neutral slate/stone fills.
- **Segmented Pill Switchers:** Used in `ThemeToggle` (`24px` circular thumbs inside a `9999px` capsule), `Projects` view mode (`List` / `Grid` inside an `8px` capsule), and `BlogArchiveList` tag filters (`9999px` filter pills). Active states animate smoothly across options using `SPRING_PILL` (`stiffness: 380, damping: 32, mass: 0.85`).

### Cards / Containers
- **Featured & Secondary Project Cards:** `16px` (featured) or `12px` (3-up) radius with Crisp White (`#ffffff`) or Charcoal Slate (`#262625` at `95%`) body, `1px` border (`#e2e8f0` light / `#4b4a48` at `60%` dark), subtle top-edge gold inset in dark mode, and a recessed `16:9` or `16:10` screenshot well (`#f1f5f9` / `#1b1b1a`) that zooms media slightly (`1.015x`–`1.03x`) on hover.
- **Recessed Media Frame & Screen Gallery (`ProjectPreview`, `ProjectGallery`):** `16px` outer well (`#f1f5f9` at `75%` / `#1b1b1a`) padding `16px`–`32px` around `12px`-rounded `9:19` portrait or `16:9` landscape screenshot buttons with snap scrolling, disabled-aware circular arrow controls, hover zoom pill, and keyboard-navigable `ImageLightbox`.
- **Empty-State Container (`Publishing soon`):** `12px` radius with `1px dashed` border (`#cad5e2` / `#4b4a48` at `80%`) and `24px` padding so absent content stays honest without looking broken.

### Navigation
- **Site Header (`SiteHeader`):** Monospace brand mark (`ta` at `16px` `600` weight) on the left, `JetBrains Mono` `12px` links (`Projects`, `Background`, `Blog`) and `ThemeToggle` capsule on the right, sitting cleanly over `32px`–`56px` top breathing room with no sticky bar clutter.
- **Article & Project Wayfinding:** Top `2px` fixed reading-progress bar (`BlogReadingProgress`), sticky `208px` `On this page` table of contents (`BlogToc`) with IntersectionObserver active highlighting, and `Previous` / `Next` footer sibling links on project pages.

### Interactive Project Row & Hover Fan
- **Structure (`ProjectListRow` + `ProjectHoverFan`):** In compact List view, each project renders an open row (`14px` vertical padding) with a `44px x 44px` `12px`-rounded tinted icon tile, title, status badges, tagline, and right-aligned mono cue (`Spring · React`). On desktop pointer hover or `focus-visible`, the row wraps in a crisp `16px`-rounded card surface and smoothly expands an `84px`-high tray revealing four overlapping, gently rotated (`-6deg` to `+6deg`) `106px x 78px` preview cards masked along the bottom edge with `EASE_SMOOTH`.

### Off the clock: Tactile Bookshelf & Vinyl Turntable
- **Structure (`Currently`):** Pairs two equal-height `16px`-rounded (`20px` padding) tonal cards (`Crisp White` at `80%` / `Smoked Stone` at `85%`). The left shelf renders 5 interactive book spines (custom cloth-spine palettes with `Bookmark` markers and `-8px` / `-2deg` selection lift) above a `2:3` cover detail pane (`AnimatePresence` horizontal slide); the right turntable pairs a `112px` rotating vinyl platter (`useAnimationFrame`, damped deceleration, `useReducedMotion` guard, animated tonearm, `Pause`/`Spin` pill) with a 4-track Spotify queue carrying per-track center-label color accents (`#efd395`, `#7dd3fc`, `#fda4af`, `#a7f3d0`).

### Editorial Footer & Animated Signature
- **Structure (`Footer` + `AnimatedSignature`):** Opens with dual tapering horizontal gradient hairlines (scaling horizontally outward from the center signature) flanking a stroke-masked `Satisfy` (`34px`) handwritten `"Tushar"` SVG animation (`prefers-reduced-motion` falls back to static text). Below sit outline social links (`GitHub`, `LinkedIn`, `X`) + inline `Copy email` confirmation, candid two-line colophon, live `Asia/Kolkata` IST minute clock, and `Back to top` button.

## Do's and Don'ts

### Do:
- Do keep Champagne Gold (#efd395) restricted to dark-mode primary actions, active states, focus rings, and sparse uppercase kickers while keeping light mode monochrome slate ink.
- Do use JetBrains Mono exclusively for controls, navigation, metadata, timestamps, indices, and tech tags, leaving Saans to carry all display headings and prose.
- Do reserve Satisfy cursive strictly for the footer animated signature mark.
- Do separate dark-mode surfaces through tonal steps (#131313 -> #1b1b1a -> #262625) and 1px hairline borders (#4b4a48) before reaching for drop shadows.
- Do pair every interactive control with explicit focus-visible rings (Deep Ink in light mode, Champagne Gold in dark mode) and preserve MotionConfig reducedMotion="user".
- Do contain showcase screenshots inside recessed Smoked Stone (#1b1b1a) or Slate Wash (#f1f5f9) media wells with crisp 1px inner frames.

### Don't:
- Don't introduce neon gradients, glassmorphic blur cards, multi-hue marketing accents, or SaaS bento dashboards.
- Don't apply Champagne Gold (#efd395) fills or text onto Daylight Paper (#f8fafc) light-mode surfaces where contrast degrades.
- Don't use Satisfy cursive anywhere outside the footer sign-off or set multi-sentence prose in JetBrains Mono.
- Don't add heavy drop shadows to cards or rows at rest; reserve deeper shadows for modal overlays and active hover previews.
- Don't replace hairline section dividers or generous 56px vertical spacing with boxed containers around Background or Blog list rows.
