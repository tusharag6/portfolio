# Intentional Design Choices (Do Not Flag or Change)

- **Light-mode default when no preference is stored** (`app/layout.tsx`, `components/theme-toggle.tsx`): Initial theme must default to `"light"` when `localStorage` has no `"theme"` key; do not fall back to `prefers-color-scheme: dark`.
- **Hero intro copy** (`components/hero.tsx`): Keep `"A software engineer based in Bangalore, building for the web and exploring the engineering behind it."` — do not add employer name (`Capgemini`) to the Hero.
- **Turntable 3-bar animated equalizer** (`components/currently.tsx`): Keep the animated 3-bar equalizer next to `SPINNING` on the `Off the clock` turntable as an intentional visual accent.
