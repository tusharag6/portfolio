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

<!-- impeccable:design-map -->
Name: Tushar Agrawal Portfolio
Colors: primary: champagne-gold #efd395; neutral: daylight-paper #f8fafc; status: amber-tint #fffbeb; primary: champagne-gold-hover #f5dfa9; primary: deep-ink #020617; primary: deep-ink-hover #1d293d (+18 more in the sidecar)
Fonts: Saans (display, headline, title, body, subhead); JetBrains Mono (label, caption, micro); Satisfy (signature)
Spacing: xs 6px, sm 12px, md 16px, lg 24px, xl 32px, 2xl 56px
Radius: sm 4px, md 6px, lg 10px, xl 12px, 2xl 16px, pill 9999px
North Star: "The Nightstand Notebook"
Rules:
- The One-Accent Night Rule. Champagne Gold (#efd395) is reserved strictly for dark mode — primary CTAs, active pill states, uppercase section kickers, focus rings, and subtle top radial light — on <=10% of any view.
- The Warmth Parity Rule. Dark mode never uses pure black (#000000) or cool blue-grays.
- The Mono-For-Chrome Rule. JetBrains Mono is restricted to navigation links, pill actions, timestamps, section indices (01 - 04), uppercase tracking kickers, and technical tags.
- The Single-Signature Rule. Satisfy cursive appears only once across the entire site — as the animated handwritten "Tushar" sign-off in the footer — never in hero headings, nav marks, or pull quotes.
- Light-Default Theme Rule. Initial theme defaults to `light` whenever `localStorage` has no saved preference (do not auto-switch to `dark` via `prefers-color-scheme`).
- Hero Copy Rule. Keep the Hero intro as `"A software engineer based in Bangalore, building for the web and exploring the engineering behind it."` (do not insert employer name into the Hero).
- Turntable Equalizer Rule. Keep the animated 3-bar equalizer next to `SPINNING` on the `Off the clock` vinyl turntable as an intentional visual accent.
- (+2 more)
Elevation:
- Micro Edge Lift: 0 1px rgb(0 0 0 / 0.05)
- Restrained Card & Frame Whisper: 0 1px 2px 0 rgb(0 0 0 / 0.05)
- Dark Top-Edge Rim Highlight: inset 0 1px 0 rgba(239, 211, 149, 0.08)
- Interactive Hover Lift: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)
- Modal Lightbox Depth: 0 25px 50px -12px rgb(0 0 0 / 0.25)
Don't:
- Don't introduce neon gradients, glassmorphic blur cards, multi-hue marketing accents, or SaaS bento dashboards.
- Don't apply Champagne Gold (#efd395) fills or text onto Daylight Paper (#f8fafc) light-mode surfaces where contrast degrades.
- Don't use Satisfy cursive anywhere outside the footer sign-off or set multi-sentence prose in JetBrains Mono.
- Don't add heavy drop shadows to cards or rows at rest; reserve deeper shadows for modal overlays and active hover previews.
- Don't replace hairline section dividers or generous 56px vertical spacing with boxed containers around Background or Blog list rows.
Map: app/saans-font.woff2
Map: lib/motion.ts
Full: .impeccable/design-full.md (read a section when you need its detail)
