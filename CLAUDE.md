# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server with hot reload
npm run build        # Production build to dist/spa/
npm test             # Run all tests once
npm run test:watch   # Run tests in watch mode
npm run lint         # ESLint check
npm run format       # Prettier format all files
```

## Tech Stack

- **Vue 3** with Composition API only (no Options API)
- **Quasar 2** with Vite bundler
- **TypeScript** in strict mode
- **vue-i18n** for internationalization (pt-BR, en, es)
- **Vitest** + Vue Test Utils for testing
- Node ^22.12 or newer required

## Architecture

**Static SPA** — no backend, no global state management. All data lives in `/src/data/` as TypeScript files.

### Key Directories

- `src/components/` — UI components; `family/` subdirectory for timeline-specific components
- `src/composables/` — Reusable composition functions (`useScrollReveal`, `useNavScroll`)
- `src/css/` — SCSS + design tokens in `css/tokens/` (colors, typography, spacing)
- `src/data/` — Static data. `cats.ts` is the single source for every cat, living and memorial. `family.ts` only re-exports the same records as `FAMILY` for the timeline.
- `src/i18n/` — Locale message files; locale persisted to localStorage key `catastrophe.locale`. `catCount.ts` feeds the cat count into the copy.
- `src/lib/` — Pure logic without Vue (`familyTimeline`, `starField`, `numberWords`)
- `src/utils/` — Small helpers (`photoUrl`, `slugify`, `yearsHome`, `htmlLang`, `legacyHashPath`)
- `src/pages/` — Route components (`IndexPage`, `FamilyTreePage`, `ErrorNotFound`, `PhotoStudioPage`)
- `src/layouts/` — `MainLayout` (standard nav/footer), `FullScreenLayout` (family timeline)

### Routing

History-mode routing (`vueRouterMode: 'history'`). `vercel.json` rewrites every path to `index.html`, and `src/router/index.ts` moves old hash links (`/#/familia`) to the real path:
- `/` — Landing page (MainLayout)
- `/familia` — Family timeline (FullScreenLayout)
- `/studio` — Photo studio for preparing cat photos (`PhotoStudioPage`), only in dev builds

### Styling

- SCSS with CSS custom properties for theming
- Design tokens in `src/css/tokens/`: `colors.css`, `fonts.css`, `typography.css`, `spacing.css`
- Brand colors: olive greens, apricot orange, cream neutrals
- No Tailwind or external CSS framework

### Data Types

Each record in `src/data/cats.ts` holds the personality attributes `fome`, `brincalhao`, `dorminhoco`, `ranzinza`, `briguento` (0-100 scale) and the timeline fields `arrival`, `birth`, `sex`, `momName`. `memorial: true` marks cats that have passed away; they leave the gallery and appear in the memorial section.

Never write the number of cats in the copy. The texts in `src/i18n/` take it from `LIVING_CATS` through `catCount.ts`, which spells it out per locale, and `index.html` gets the share text through `htmlVariables` in `quasar.config.ts`.
