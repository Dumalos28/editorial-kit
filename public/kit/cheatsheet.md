# The Editorial Kit — cheat sheet

Paper, ink, hairlines, one rust accent. Everything below comes from `tokens.css` — change a token, change the site.

## 1. Drop-in order

```html
<meta name="theme-color" content="#f3efe4">
<meta name="color-scheme" content="light">
<link rel="stylesheet" href="kit/fonts.css">
<link rel="stylesheet" href="kit/tokens.css">
<link rel="stylesheet" href="kit/editorial.css">
<script src="kit/editorial.js" defer></script>
```

## 2. Tokens

| Token | Value | Job |
| --- | --- | --- |
| `--paper` | `#f3efe4` | page background |
| `--paper-2` | `#e9e3d2` | cards, callouts, second surface |
| `--ink` | `#13120e` | text, dark surfaces, buttons |
| `--ink-2` | `#3c3930` | body copy |
| `--ink-3` | `#655f50` | muted labels (5.5:1 on paper) |
| `--rule` | `#cbc2ac` | 1px hairlines and borders |
| `--signal` | `#c43d12` | the ONE accent (4.5:1 on paper) |
| `--signal-2` | `#9a2f0b` | accent hover |
| `--ember` | `#ff7a4d` | accent on dark surfaces (7.3:1 on ink) |

Fonts: `--font-display: Instrument Serif` · `--font-sans: Instrument Sans` · `--font-mono: JetBrains Mono`.
Space: 4px base (`--space-1 … --space-24`). Layout: `--shell-max: 82rem`, `--gutter: clamp(1.25rem, 4vw, 3.5rem)`, `--measure: 66ch`.
Shape: `--radius: 0px`, `--border`, `--border-strong`, `--shadow-sm` (4px), `--shadow-md` (8px), `--shadow-accent` (9px rust).
Motion: `--ease-out-soft: cubic-bezier(.22,1,.36,1)`, `--ease-out-back`, `--dur-fast: 180ms`, `--dur-mid: 300ms`, `--dur-reveal: 720ms`, `--dur-hero: 950ms`.

## 3. Classes in `editorial.css`

**Layout** `.shell` `.rule` `.skip-link` `.grain` `.chip-row` `.no-scrollbar`

**Type** `.display` `.h1` `.h2` `.h3` `.lede` `.body` `.small` `.mono` `.label` `.accent` `.ledger` + `.ledger-line`
Helpers: `.u-ink` `.u-ink-2` `.u-ink-3` `.u-paper` `.u-paper-60` `.u-mt-2 … .u-mt-12`

**Links & buttons** `.ulink` `.ulink-signal` `.btn` `.btn-invert` `.glink` `.arrow-move` `.chip`
(active chip: `aria-current="page"`)

**Cards** `.card` `.card-strong` `.source-card` (`.label`, `.title`, `.note`)
`.code-card` > `.code-head` (`.code-dots`) + `.code-body` + `.type-cursor`

**Lists** `.steps` (ol > li > h3 + p, auto 01/02 numbers) · `.arrow-list` · `.trap-list`

**Callouts** `.callout` · `.quote`

**Stats** `.stats` > `.stat` > `.label` + `.stat-value` (`.is-signal`)

**Forms** `.field-row` > `.field` (input / select / textarea) + `.field-error` · `aria-invalid="true"`

**Progress** `.progress-toggle` (`aria-pressed`, `data-toggle` for demo) > `.progress-box` + label · `.progress-bar` > `.progress-fill` · `.progress-dot` (`data-on`)

**Motion** `.line-mask` > `.line-inner` · `.fade-up` · `[data-reveal]` + `[data-reveal-group]` · `.scroll-progress` + `data-scroll-progress` · `.site-header` (adds `data-scrolled`) · `.pulse` · `data-typewriter` · `data-copy`

## 4. Copy-paste snippets

```html
<!-- Hero headline with the one italic accent word -->
<h1 class="display">
  <span class="line-mask"><span class="line-inner">Good work</span></span>
  <span class="line-mask"><em class="line-inner accent" style="--d:160ms">needs a point of view.</em></span>
</h1>

<!-- Section ledger -->
<p class="ledger"><span>01</span><span class="ledger-line"></span><span>Kicker</span></p>

<!-- Buttons -->
<a class="btn" href="#">Primary <span class="arrow-move">→</span></a>
<a class="glink ulink" href="#">Text link <span class="arrow-move">→</span></a>

<!-- Feature card with hard shadow -->
<div class="card-strong">
  <p class="label">01 — Card</p>
  <h3 class="h2 u-mt-2">Card title</h3>
  <p class="body u-mt-2">Short, useful words.</p>
</div>

<!-- Numbered steps -->
<ol class="steps">
  <li><h3>Step title</h3><p>Step explanation.</p></li>
</ol>

<!-- Form field -->
<div class="field-row">
  <div><label class="label" for="name">Name</label><input class="field" id="name" name="name" placeholder="Your name"></div>
  <div><label class="label" for="email">Email</label><input class="field" id="email" type="email" placeholder="you@example.com"></div>
</div>
```

## 5. The rules (anti-AI-slop checklist)

1. Only tokens for colour/font/space. No raw hex outside `tokens.css`.
2. One accent colour, under ~5% of pixels. No gradients, no stock images.
3. Paper + ink — never pure `#fff` or `#000`.
4. Square corners (`--radius: 0`), 1px hairlines, one hard shadow style.
5. Serif display, sans body, mono labels. One italic accent word per heading.
6. Headings ≤ 12 words, lede ≤ 2 sentences, body measure ≤ 66ch.
7. Contrast ≥ 4.5:1 for normal text (checked: ink 16.3, ink-2 10.0, ink-3 5.5, signal 4.5).
8. `:focus-visible` on everything; tap targets ≥ 44px on touch.
9. Motion: transform/opacity only, 180–950ms, eased; all off under `prefers-reduced-motion`.
10. Every section earns its place. Real words, real numbers, no placeholder copy.
