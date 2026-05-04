# Margot Butik — Design Decisions (frozen)

## Aesthetic Direction

**01 — Minimalism & Swiss Style / Editorial**

Reasons:
- Existing logo (navy + cream + line-art shell + light sans-serif wordmark) already lives in this language
- Audience: mature women shopping for refined pieces — Swiss layout speaks to them, won't feel loud
- 10. yıl + trust positioning needs gravitas, not flash
- "TARZINIZ KONUŞULACAK" reads like an Aritzia / COS / Vogue editorial pull-quote
- Differentiates from Trendyol's busy marketplace UI (we're the calm, premium showcase)

Alternatives considered and rejected:
- Dark OLED Luxury — too "exclusive private banking", clashes with "evden satmıyoruz, mağazamız Maltepe'de" community-trust messaging
- 3D Hyperrealism — overkill for a local boutique
- Aurora Mesh — wrong tone (AI/tech)
- Brutalism / Vibrant Maximalist — wrong audience

## Typography Pair (frozen, no Inter/Roboto/Lato)

| Role | Font | Why |
|------|------|-----|
| Display | **Fraunces** | Variable serif with optical-size + soft-axis. High contrast, editorial feel, free on Google Fonts. Fashion magazines (US Open, Bloomberg, etc.) use it. |
| Body | **Instrument Sans** | Distinctive geometric sans by Studio Sun & Stars. Fresh, cleaner than DM Sans / Manrope. Free on Google Fonts. Pairs surprisingly well with Fraunces. |
| Mono / Caption | system-ui small-caps with letter-spacing as fallback caption style — no monospace needed |

Weight extremes:
- Fraunces: 100 (hero secondary), 700–900 (hero primary, h1)
- Instrument Sans: 400 (body), 500 (link/button), 600 (small headers)

## Color Palette (frozen, derived from logo)

```css
:root {
  /* Surface */
  --c-bg:        #FAF7F0;  /* warm cream — page background */
  --c-bg-alt:    #F1ECE0;  /* one shade darker for sections */
  --c-bg-card:   #FFFFFF;  /* product cards on cream */

  /* Foreground */
  --c-fg:        #0C1D3F;  /* deep navy — body text, headlines */
  --c-fg-soft:   #4A5878;  /* muted navy — secondary copy */
  --c-fg-mute:   #8A93A8;  /* metadata, captions */

  /* Accent */
  --c-accent:    #BFA67A;  /* warm gold — hairline accents only */
  --c-accent-2:  #0C1D3F;  /* navy doubles as accent */

  /* Lines */
  --c-line:      #DCD3C3;  /* hairline divider */
  --c-line-dark: #0C1D3F;  /* heavy divider */
}
```

Usage rule:
- Cream backgrounds dominate; navy is the hero color
- Gold appears only as: hairline rules between sections, hover underlines, small editorial flourishes
- Never put navy text on white card without a cream surrounding — pure white feels cold

## Layout Philosophy

- **12-column asymmetric grid** with intentional broken alignment
- **Editorial scale**: hero typography `clamp(3rem, 9vw, 10rem)` with overlapping image
- **Generous whitespace**: minimum `--sp-6: 6rem` between major sections, `--sp-7: 9rem` on desktop
- **Caption typography**: `text-transform: uppercase; letter-spacing: 0.18em; font-size: 0.75rem`
- **One full-bleed photo per page** (hero), then alternating tight grid + wide grid
- **Desktop nav**: text-only, generous spacing, subtle underline animation
- **Mobile nav**: full-screen overlay with large editorial-scale links

## Motion Vocabulary

- **Page load**: staggered reveal — eyebrow → h1 first letter → h1 rest → subtitle → CTA. Total ~1.4s.
- **Scroll reveal**: text rises 24px + fades, IntersectionObserver triggered, `cubic-bezier(0.22, 1, 0.36, 1)` (gentle ease-out)
- **Hero image**: subtle parallax via `transform: translate3d(0, scrollY * -0.1, 0)`
- **Hover on links**: thin underline grows from left
- **Hover on product card**: image scales 1.04, eyebrow gold-line draws across, no shadows
- **No glitch / no neon / no glass blur** — purity of form

## Wow Factor (the one thing people remember)

The **MARGOT wordmark used as a typographic monument** — a giant ~30vw-tall thin sans-serif "MARGOT" that splits the page horizontally near the bottom of hero, with the line-art shell as a counter-form. This is the brand asset (we already have the logo file). On scroll, it reveals letter-by-letter with a stagger.

## What We Won't Do (per user directive + iron rules)

- ❌ No Italian flag, "Made in Italy", Milan, Italia/Italy text or imagery
- ❌ No fabricated review quotes (ratings only)
- ❌ No purple gradients, no Inter, no generic AI aesthetics
- ❌ No emoji (✨💥) in body copy of the site (they exist in source bio but feel cheap on a premium site — replace with proper typography)
- ❌ No 3D / no glass / no neon / no playful pastels

## Spacing & Rhythm (4/8 base, Fibonacci-tinged)

```css
:root {
  --sp-1: 4px;   /* hairline gap */
  --sp-2: 8px;   /* min between touch targets */
  --sp-3: 12px;
  --sp-4: 16px;  /* base unit */
  --sp-5: 24px;
  --sp-6: 40px;
  --sp-7: 64px;
  --sp-8: 96px;  /* section min */
  --sp-9: 144px; /* desktop section */
  --sp-10: 192px; /* hero breathing room */
}
```

Section vertical rhythm:
- Mobile: minimum `--sp-7` (64px) between sections, hero gets `--sp-8` (96px)
- Desktop: minimum `--sp-8` (96px) between sections, hero gets `--sp-10` (192px)

## Type Scale (Major Third 1.25 ratio + editorial jumps)

```css
:root {
  --fs-cap: clamp(0.6875rem, 0.65rem + 0.2vw, 0.75rem);   /* 11–12px caption uppercase */
  --fs-sm:  0.875rem;                                       /* 14px helper */
  --fs-body: 1rem;                                          /* 16px body min */
  --fs-lg:  1.125rem;                                       /* 18px lead */
  --fs-h3:  clamp(1.25rem, 1rem + 1vw, 1.75rem);            /* 20–28px */
  --fs-h2:  clamp(1.75rem, 1rem + 3vw, 3rem);               /* 28–48px */
  --fs-h1:  clamp(2.5rem, 1rem + 6vw, 5.5rem);              /* 40–88px */
  --fs-display: clamp(4rem, 0rem + 14vw, 12rem);            /* 64–192px the MARGOT monolith */
  --lh-tight: 1.05;
  --lh-snug:  1.2;
  --lh-body:  1.6;
}
```

Body text: 16px minimum (mobile auto-zoom prevention). Line-length capped at 65ch on prose blocks.

## Breakpoints (mobile-first)

```css
/* base = mobile 375+ */
@media (min-width: 480px)  { /* large phone */ }
@media (min-width: 768px)  { /* tablet */ }
@media (min-width: 1024px) { /* desktop */ }
@media (min-width: 1440px) { /* wide desktop */ }
```

Container: `max-width: 1280px; margin: 0 auto; padding: 0 var(--sp-5)` (24px), bumps to `--sp-7` (64px) at ≥1024px.

## Interaction States (must be explicit on every interactive)

| State | Treatment |
|-------|-----------|
| Default | As designed |
| Hover (desktop) | Link: gold underline grows from left over 220ms cubic-bezier(0.22,1,0.36,1). Button: bg darkens 6%. Product card: image `transform: scale(1.04)`, caption rule slides in from left, no shadow. |
| Active / Pressed | `transform: scale(0.98)` for buttons & cards, 80ms |
| Focus-visible | 2px solid `--c-accent` (gold), offset 3px, never removed |
| Disabled | `opacity: 0.4; cursor: not-allowed; pointer-events: none` |

All transitions: `transition: transform 220ms cubic-bezier(0.22,1,0.36,1), color 180ms ease-out, background-color 180ms ease-out;`

## Motion Tokens

```css
:root {
  --ease-out:  cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in:   cubic-bezier(0.65, 0, 0.85, 0.4);
  --ease-soft: cubic-bezier(0.45, 0, 0.55, 1);
  --t-fast:   140ms;
  --t-base:   220ms;
  --t-slow:   400ms;
  --t-page:   1200ms; /* hero load orchestration */
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

Page-load stagger (hero): eyebrow at 0ms, h1 letters at 80ms each (first letter at 200ms), subtitle at 700ms, CTA at 900ms. Total ~1.4s.

Scroll reveal: 24px translateY + opacity 0→1 over `--t-base`, IntersectionObserver threshold 0.15. 30ms stagger per child.

Exit animations: 60% of enter (i.e. ~140ms vs 220ms enter).

## Component Specs

### Buttons
- Primary: `background: var(--c-fg); color: var(--c-bg); padding: 14px 28px; min-height: 48px; border: 0; letter-spacing: 0.04em; font-weight: 500; text-transform: uppercase; font-size: 12px; border-radius: 0` (square, editorial)
- Secondary: `background: transparent; color: var(--c-fg); border: 1px solid var(--c-line-dark); padding: 13px 27px;`
- Ghost: text-only with hover gold underline grow

### Product Card
- Image fills card top, 4:5 aspect ratio (`aspect-ratio: 4/5; object-fit: cover; loading: lazy`)
- Below image: 16px padding
- Title: Instrument Sans 500 16px, max 2 lines truncate
- Price: Fraunces 700 18px navy
- Hover: image scale 1.04, gold horizontal rule fades in below title
- Caption-style "Trendyol'da Görüntüle" link, gold on hover

### Navigation
- Desktop: 80px height, transparent on hero, opaque cream-95% on scroll past 100px
- Logo wordmark left, text links centered, contact button right
- Active page: gold underline 2px, 100% width
- Mobile: 64px height, hamburger right, full-screen overlay menu (cream bg, navy huge serif links, stagger 50ms)

### Hours Table
- Two columns: day name (left, navy 16px Instrument Sans), hours (right tabular-nums, navy 16px)
- Row height 48px (touch target)
- 1px hairline gold between rows
- Today row: navy bg, cream text

## Critical Performance Rules

- **WebP/AVIF** for all photos via sharp (already in deps)
- **Responsive srcset**: 480w / 768w / 1280w generated
- **Lazy load** all below-fold images: `loading="lazy" decoding="async"`
- **Preload** only Fraunces 700 + Instrument Sans 400 woff2
- **Inline critical CSS** for hero in `<head>` (deferred styles.css for rest)
- **Reserve space**: every `<img>` has `width`/`height` attrs or wrapper with `aspect-ratio`
- **Font-display: swap** on @font-face (Google Fonts URL handles this)
- **Resource hints**: `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`

## Accessibility Floor (non-negotiable)

- All text ≥ 4.5:1 contrast against its background — verify with tooling
- All interactive elements have `:focus-visible` style
- All `<img>` have meaningful `alt`
- Heading sequence: page has exactly one `h1`, no skipped levels
- `lang="tr"` on `<html>`
- Touch targets ≥ 44×44 (we set 48 minimum on buttons)
- Keyboard reachable nav (Tab order = visual order)
- `prefers-reduced-motion` honored
- Skip-link to `#main-content` at top of page

## Content-to-Aesthetic Mapping

| Content | Treatment |
|---------|-----------|
| Hero "Margot Butik" + tagline | Massive Fraunces serif over storefront photo, navy on cream overlay |
| Value props ("Mağazadan satıyoruz", "10. Yıl") | 3-column editorial blocks, gold hairline above each |
| Categories | Image-led tiles, category name in caption-style small-caps |
| Featured products | 4-up tight grid, oversized whitespace below, caption-only metadata |
| Trust badges (5.0★, 9.6/10) | Numerals in Fraunces 900, label in Instrument Sans uppercase |
| Hours table | Two-column flush-right table, typographic-only |
| Map | Full-bleed iframe with thin gold border |
| Footer | Centered single column, navy background, cream text — the only navy section |
