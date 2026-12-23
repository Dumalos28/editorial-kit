# The Editorial Kit

**Paper, ink, hairlines and one signal colour — a reusable UI/UX system you can copy, download and ship.**

A documentation + live-showcase site for a complete design system: tokens, three self-hosted
typefaces, 16 components with copyable HTML, a motion layer, and **10 full preset themes** (each
with its own searchable entry, live preview, copy buttons and downloadable `.css`).

- **Live:** https://dumalos28.github.io/editorial-kit/
- **Repo:** https://github.com/Dumalos28/editorial-kit
- **Real-world example built with it:** https://dumalos28.github.io/senior-track/

---

## The pages

| Page | URL | What it is |
| --- | --- | --- |
| Overview | `/` | What is inside + **why it reads as professional** (9 decisions) + default-output vs built-on-purpose ledger |
| Foundations | `/foundations/` | Colour (9 tokens, contrast numbers), typography (3 families + live fluid scale), space & grid, shape & depth, motion (with replay demos) |
| Components | `/components/` | 16 live components, each with a **Copy** button on its snippet |
| Presets | `/themes/` | **Searchable gallery of 10 UI styles** — filter by category, search by mood/keyword |
| Preset page | `/themes/<id>/` | Full live preview, click-to-copy palette, font stacks, copy preset CSS, **download `<id>.css`**, prev/next |
| Use it | `/use/` | Download links for every file, copyable install snippets, 10-point pre-ship check |
| 404 | any missing URL | "Nothing here but paper." with preset links |

## The 10 presets

| # | Preset | Mood | Fonts (display / body / mono) |
| --- | --- | --- | --- |
| 01 | Editorial Paper | Warm, literary, print-like | Instrument Serif / Instrument Sans / JetBrains Mono |
| 02 | Neon Terminal | Late-night command line | Space Mono / IBM Plex Mono / JetBrains Mono |
| 03 | Swiss Minimal | Objective, grid-driven | Archivo / Inter / IBM Plex Mono |
| 04 | Nordic Calm | Quiet, airy, sage | Fraunces / Manrope / DM Mono |
| 05 | Neo-Brutalist Pop | Loud borders, candy colour | Archivo Black / Space Grotesk / Space Mono |
| 06 | Midnight Glass | Deep navy, soft glass | Sora / Inter / JetBrains Mono |
| 07 | Luxury Serif | Forest green & gold | Cormorant Garamond / Jost / DM Mono |
| 08 | Playful Pastel | Soft candy, rounded | Fredoka / Nunito Sans / DM Mono |
| 09 | Blueprint Technical | Navy grid, mono notes | IBM Plex Sans / IBM Plex Mono |
| 10 | Retro Sunset | 1970s sand & espresso | Abril Fatface / DM Sans / DM Mono |

Each preset page has: a **live preview** rendered with the actual fonts and tokens, palette swatches
(click to copy the hex), font stacks (copy button), Google Fonts `@import` (copy), traits, best-for
tags, a copyable token snippet, and a **downloadable `.css` file** (`/kit/themes/<id>.css`).

## The reusable kit — `/kit/` (also downloadable as a zip)

| File | Purpose |
| --- | --- |
| `kit/editorial-kit.zip` | The fastest start — everything below, zipped |
| `kit/tokens.css` | Colour, type, space, layout, shape, motion as CSS custom properties |
| `kit/fonts.css` + `kit/fonts/*.woff2` | Self-hosted Instrument Serif, Instrument Sans, JetBrains Mono (+ OFL licences) |
| `kit/editorial.css` | Reset, typography classes, 16 components, motion, reduced-motion & touch support |
| `kit/editorial.js` | Optional vanilla helpers: header state, reading progress, reveals, typewriter, `[data-copy]`, `[data-toggle]` |
| `kit/tailwind-v4-theme.css` | Same tokens as a Tailwind v4 `@theme` block |
| `kit/starter.html` | Complete ready-to-edit page using the kit — open it in a browser |
| `kit/cheatsheet.md` | One-page reference: tokens, classes, snippets, 10 rules |
| `kit/favicon.svg`, `kit/LICENSE.txt`, `kit/README.md` | Mark, licence, quick start |

The showcase site **dogfoods the kit**: it links `kit/fonts.css`, `kit/tokens.css`,
`kit/editorial.css` and `kit/editorial.js` directly. The colour swatches, font stacks, preset tokens,
code blocks and CSS files all have **one-tap copy / download** buttons.

### Quick start (plain HTML)

```html
<meta name="theme-color" content="#f3efe4">
<meta name="color-scheme" content="light">
<link rel="stylesheet" href="kit/fonts.css">
<link rel="stylesheet" href="kit/tokens.css">
<link rel="stylesheet" href="kit/editorial.css">
<script src="kit/editorial.js" defer></script>
```

Copy `kit/starter.html` → `index.html`, swap the words, ship it anywhere.

## Stack (showcase)

- **Astro 7** static build, `@astrojs/sitemap`, Tailwind CSS v4 + `@tailwindcss/vite`
- Design system loaded as static CSS/JS from `/kit/` (so what you see is what you download)
- Preset previews: one data-driven `ThemePreview.astro` renders all 10 styles from `src/data/themes.ts`;
  theme fonts load lazily from Google Fonts per card on `/themes`, and via a direct link on each preset page
- Showcase-only script `src/scripts/showcase.ts`: `[data-copy-value]` copy buttons, lazy fonts,
  motion-demo replay, preset search + category filter
- Preset CSS files generated at build time by `src/pages/kit/themes/[id].css.ts`

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview
```

GitHub Pages base-path test (Git Bash needs `MSYS_NO_PATHCONV=1`):

```bash
MSYS_NO_PATHCONV=1 SITE_URL="https://dumalos28.github.io" BASE_PATH="/editorial-kit/" npm run build
MSYS_NO_PATHCONV=1 BASE_PATH="/editorial-kit/" npm run preview
```

## Editing

| What | Where |
| --- | --- |
| Site name, author, GitHub links | `src/data/site.ts` |
| Presets: colours, fonts, mood, preview text, traits | `src/data/themes.ts` |
| Portable kit CSS/JS/fonts/docs | `public/kit/` |
| Pages | `src/pages/` (Overview, Foundations, Components, Themes index + `[id]`, Use, 404) |
| Showcase-only styles | `src/styles/global.css` |
| Shared components | `src/components/` (BaseHead, SiteHeader, KitTabs, SiteFooter, CodeBlock, ThemePreview) |

Rebuild `public/kit/editorial-kit.zip` after editing kit files (PowerShell):

```powershell
$src = 'public\kit'; $dst = "$src\editorial-kit.zip"; Remove-Item $dst -ErrorAction SilentlyContinue
Compress-Archive -Path (Get-ChildItem $src | Where-Object Name -ne 'editorial-kit.zip').FullName -DestinationPath $dst
```

## Publish

```bash
gh auth login --hostname github.com --git-protocol https --web --scopes "repo,workflow"
npm run publish
```

`scripts/publish.mjs` creates the repo, enables GitHub Pages (GitHub Actions), pushes `main`, waits
for the workflow and prints the live URL. Pushing to `main` afterwards redeploys automatically via
`.github/workflows/deploy.yml`.

## Verified

- 17 static pages (Overview, Foundations, Components, 10 preset pages, Presets gallery, Use, 404)
  build cleanly; preset `.css` files return `text/css`.
- Every page loads kit CSS/JS from `/kit/` at the correct base path (`/` locally, `/editorial-kit/` on Pages).
- Copy buttons (`data-copy`, `data-copy-value`) work on colour swatches, font stacks and tokens;
  replay demos restart animations; preset search + category filters update the count and empty state.
- No horizontal overflow at 1440 / 1024 / 768 / 412 / 360 px; tap targets ≥ 44px on touch.
- Static audit: one `<h1>` per page, no duplicate ids, labelled controls, no empty links/buttons,
  `prefers-reduced-motion` disables all animation.
- Live on GitHub Pages at https://dumalos28.github.io/editorial-kit/
