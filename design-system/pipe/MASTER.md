# Design System Master File — pipe

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** pipe
**Category:** Career companion (product app, Operate mode)
**Canonical source:** `design/docs/design-tokens.md` (this file mirrors it; when they differ, `design/docs/design-tokens.md` wins)

---

## Global Rules

### Color Palette (light theme)

| Role | Hex | Token | CSS Variable |
|------|-----|-------|--------------|
| Primary (action fill) | `#066B4D` | `primary-600` | `--color-primary` |
| On Primary | `#FFFFFF` | — | `--color-on-primary` |
| Primary (brand base) | `#087F5B` | `primary-500` | `--color-primary-base` |
| Primary hover | `#05563F` | `primary-700` | `--color-primary-hover` |
| Primary active | `#064532` | `primary-800` | `--color-primary-active` |
| Accent / CTA | `#7654C8` | `accent-500` | `--color-accent` |
| On Accent / CTA | `#1A130E` | `neutral-950`-ish | `--color-on-accent` |
| Accent hover | `#6342AE` | `accent-600` | `--color-accent-hover` |
| Background | `#FBF8F7` | `neutral-50` (Tangy White) | `--color-background` |
| Foreground | `#1A130E` | `neutral-950` (Tangy Black) | `--color-foreground` |
| Card / Surface | `#FBF8F7` | `neutral-50` | `--color-card` |
| Card Foreground | `#1A130E` | `neutral-950` | `--color-card-foreground` |
| Muted | `#F4EFED` | `neutral-100` | `--color-muted` |
| Muted Foreground | `#8C817B` | `neutral-500` | `--color-muted-foreground` |
| Border | `#E8E1DE` | `neutral-200` | `--color-border` |
| Border subtle | `#F4EFED` | `neutral-100` | `--color-border-subtle` |
| Destructive | `#DC2626` | `danger-600` | `--color-destructive` |
| On Destructive | `#FFFFFF` | — | `--color-on-destructive` |
| Ring / Focus | `#087F5B` | `primary-500` | `--color-ring` |

**Semantic families (500 base):** success `#16A34A`, warning `#D97706`, danger `#DC2626`, info `#0284C7`.
**Full 50–950 ramps:** `design/docs/design-tokens.md`.
**Color notes:** emerald + violet; built for perceptual uniformity. Accent always carries dark text.

### Color Palette (dark theme)

| Role | Hex | Token |
|------|-----|-------|
| Background | `#1A130E` | `neutral-950` (Tangy Black) |
| Surface | `#241C17` | `neutral-900` |
| Surface muted | `#51463F` | `neutral-700` |
| Text primary | `#FBF8F7` | `neutral-50` (Tangy White) |
| Text secondary | `#AEAEAE` | `neutral-300` |
| Border | `#362D27` | `neutral-800` |
| Border subtle | `#51463F` | `neutral-700` |
| Primary action fill | `#78C4A7` (`primary-300`) | dark text `#1A130E` |
| Accent CTA fill | `#B49BEA` (`accent-400`) | dark text `#1A130E` |
| Focus ring | `#45A985` (`primary-400`) | — |

### Typography

- **Logo/Display:** Outfit 700 (logo and brand moments only)
- **Interface:** IBM Plex Sans 400 / 500 / 600 / 700
- **Data/Mono:** JetBrains Mono 400 / 500 (codes, API keys, metadata; OFL-1.1)
- **Mood:** confident, approachable, modern — career mentor that understands technology
- **Google Fonts:** [Outfit + IBM Plex Sans](https://fonts.googleapis.com/css2?family=Outfit:wght@700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap');
```

**Type scale:** Display 32/700 (1.2) · H1 24/700 (1.25) · H2 20/600 (1.3) · Body 16/400 (1.5) · Label 14/600 (1.4) · Caption 12/400 (1.4). Max measure 65–75ch.

### Spacing Variables (4px base)

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | `4px` / `0.25rem` | Tight gaps |
| `--space-2` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-3` | `12px` / `0.75rem` | Compact padding |
| `--space-4` | `16px` / `1rem` | Standard padding |
| `--space-5` | `20px` / `1.25rem` | Medium gaps |
| `--space-6` | `24px` / `1.5rem` | Section padding |
| `--space-8` | `32px` / `2rem` | Large gaps |
| `--space-10` | `40px` / `2.5rem` | Section margins |
| `--space-12` | `48px` / `3rem` | Page sections |
| `--space-16` | `64px` / `4rem` | Hero padding |

### Shape & Depth

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | `6px` | Compact controls |
| `--radius-md` | `8px` | Buttons, fields |
| `--radius-lg` | `12px` | Containers, dialogs |
| `--radius-full` | `999px` | Circular/pill controls |
| `--shadow-1` | `0 1px 2px -1px #1A130E24` | Banners, toast accent bar |
| `--shadow-2` | `0 4px 12px -2px #1A130E33` | Toasts, drawers, beacons |
| `--shadow-3` | `0 8px 24px -4px #1A130E47` | Modals |
| `--scrim-soft` | `#1A130E59` | Dismissible scrims |
| `--scrim-strong` | `#1A130EB3` | Blocking overlays |

Use a 1px neutral border before adding shadow. No gradients.

### Motion

| Token | Value | Usage |
|-------|-------|-------|
| `--motion-fast` | `120ms` | Hover, press feedback |
| `--motion-normal` | `200ms` | State changes |
| `--motion-slow` | `300ms` | Overlays, disclosure |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | All standard easing |

---

## Component Specs

### Buttons

```css
/* Primary Button (light theme) */
.btn-primary {
  background: #066B4D;      /* primary-600 */
  color: #FFFFFF;
  padding: 10px 16px;
  border-radius: 8px;       /* radius-md */
  font-family: 'IBM Plex Sans', sans-serif;
  font-weight: 600;
  font-size: 14px;
  border: 1px solid #066B4D;
  transition: background-color 120ms cubic-bezier(0.2, 0, 0, 1);
  cursor: pointer;
}
.btn-primary:hover { background: #05563F; }   /* primary-700 */
.btn-primary:active { background: #064532; }  /* primary-800 */
.btn-primary:focus-visible { outline: 2px solid #087F5B; outline-offset: 2px; }
.btn-primary:disabled { background: #F4EFED; color: #8C817B; cursor: not-allowed; }

/* Accent CTA — always dark text */
.btn-accent {
  background: #7654C8;      /* accent-500 */
  color: #1A130E;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
.btn-accent:hover { background: #6342AE; }    /* accent-600 */
```

### Cards

```css
.card {
  background: #FBF8F7;      /* neutral-50 */
  border: 1px solid #E8E1DE; /* neutral-200 */
  border-radius: 12px;      /* radius-lg */
  padding: 24px;            /* space-6 */
  transition: box-shadow 200ms cubic-bezier(0.2, 0, 0, 1);
}
.card:hover { box-shadow: 0 4px 12px -2px #1A130E33; }
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E8E1DE;   /* neutral-200 */
  border-radius: 8px;          /* radius-md */
  font-family: 'IBM Plex Sans', sans-serif;
  font-size: 16px;
  background: #FBF8F7;
  color: #1A130E;
  transition: border-color 120ms cubic-bezier(0.2, 0, 0, 1);
}
.input::placeholder { color: #8C817B; } /* neutral-500 */
.input:focus-visible {
  border-color: #087F5B;       /* primary-500 */
  outline: 2px solid #087F5B;
  outline-offset: 2px;
}
```

### Modals

```css
.modal-overlay {
  background: #1A130EB3;       /* scrim-strong */
}
.modal {
  background: #FBF8F7;
  border: 1px solid #E8E1DE;
  border-radius: 12px;         /* radius-lg */
  padding: 32px;
  box-shadow: 0 8px 24px -4px #1A130E47;
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Direction:** Career Companion — confident, approachable, modern; career mentor that understands technology without being corporate-rigid. Swiss-style clarity with warm accents.

**Keywords:** clean, spacious, functional, high contrast, geometric, grid-based, essential, approachable

**Best For:** career management, application tracking, professional tools, SaaS platforms

**Key Effects:** subtle hover (120–200ms), smooth transitions, clear type hierarchy, fast loading, no gradients

### Page Pattern

**App surface (Operate mode):** list + detail layouts, consistent navigation, scanability. Use the `Hero + Features + CTA` pattern only for marketing/landing surfaces:

- **CTA Placement:** Hero (sticky) + Bottom
- **Section Order:** Hero with headline/image > Value prop > Key features (3-5) > CTA section > Footer
- **Conversion Strategy:** verify CTA label contrast ≥ 4.5:1 against button fill; keep focus and component boundaries independently visible; disable hero parallax under reduced motion.

---

## Anti-Patterns (Do NOT Use)

- ❌ **Emojis as icons** — use SVG icons (Lucide; ISC license; never mix icon libraries)
- ❌ **Gradients** — depth comes from 1px border + soft shadow
- ❌ **Color as the only state signal** — always pair with text or an accessible icon label
- ❌ **Accent with light text** — accent always carries dark text (`neutral-950`)
- ❌ **Accent with light text** — accent always carries dark text (`neutral-950`)
- ❌ **Missing cursor:pointer** — all clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — avoid scale transforms that shift layout
- ❌ **Low contrast text** — maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — use transitions (120–300ms)
- ❌ **Invisible focus states** — focus states must be visible for a11y
- ❌ **Re-typesetting the wordmark** — Outfit 700 only

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use Lucide SVG instead)
- [ ] All icons from a single icon set (Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (120–300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Dark mode: text contrast 4.5:1 minimum (use dark-theme tokens)
- [ ] Accent always paired with dark text
- [ ] Focus states visible for keyboard navigation (2px ring, 2px offset)
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
