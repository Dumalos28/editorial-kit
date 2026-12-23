# The Editorial Kit — files

A reusable UI/UX system: warm paper, near-black ink, hairlines, one rust accent, three typefaces,
square corners, hard offset shadows and motion with a job.

## What is in this folder

| File | What it is |
| --- | --- |
| `fonts.css` | `@font-face` rules for the 5 self-hosted woff2 files (SIL OFL). |
| `fonts/` | Instrument Serif (400 + italic), Instrument Sans (variable normal + italic), JetBrains Mono (variable) + licence texts. |
| `tokens.css` | All design tokens as CSS custom properties: colour, type, space, layout, shape, motion. |
| `editorial.css` | Base reset, typography classes, components (buttons, cards, chips, lists, forms, stats, progress), motion and accessibility rules. |
| `editorial.js` | Optional vanilla helpers: header state, reading progress, scroll reveals, typewriter, copy buttons, toggle demo. |
| `tailwind-v4-theme.css` | Tailwind CSS v4 `@theme` block if you prefer utility classes. |
| `starter.html` | A complete ready-to-edit page using the kit. Open it in a browser. |
| `cheatsheet.md` | One-page reference of tokens, classes, snippets and the 10 rules. |
| `favicon.svg` | The kit mark — replace the letter with yours. |

## Quick start

1. Copy the whole `kit/` folder into your project (next to your `index.html`).
2. Copy `starter.html` to `index.html` and edit the words.
3. Or start from a blank page:

```html
<meta name="theme-color" content="#f3efe4">
<meta name="color-scheme" content="light">
<link rel="stylesheet" href="kit/fonts.css">
<link rel="stylesheet" href="kit/tokens.css">
<link rel="stylesheet" href="kit/editorial.css">
<script src="kit/editorial.js" defer></script>
```

## The rules

- Use tokens only. No raw hex outside `tokens.css`.
- One accent colour, used sparingly. Paper and ink, never pure white/black.
- Square corners, hairline rules, one hard shadow style.
- Serif display, sans body, mono labels; one italic accent word per headline.
- Every animation is optional and switches off under `prefers-reduced-motion`.
- Read `cheatsheet.md` before shipping.
