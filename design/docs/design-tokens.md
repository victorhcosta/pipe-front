# Design Tokens — Pipe

Canonical token contract for the Pipe visual identity. Every color family runs on a `50`–`950` Tailwind-style scale, built in **OKLCH** for perceptual uniformity (consistent lightness across hues, no muddy mid-tones). The neutral foundation keeps **Tangy White** (`#FBF8F7`) and **Tangy Black** (`#1A130E`).

## Color Families

| Family | Role | Base (OKLCH) | Hex reference (500) | Sensation |
|--------|------|--------------|---------------------|-----------|
| `primary-*` | Actions, brand, links | `oklch(43% 0.16 160)` | `#087F5B` | Emerald — fresh, confident, growth-oriented |
| `accent-*` | Emphasis, CTAs, "next step" | `oklch(60% 0.22 285)` | `#7654C8` | Violet — complementary, expressive |
| `success-*` | Confirmation, completion | `oklch(60% 0.146 150)` | `#16A34A` | Balanced green |
| `warning-*` | Caution, attention | `oklch(68% 0.150 70)` | `#D97706` | Golden amber |
| `danger-*` | Destructive, blocking | `oklch(58% 0.180 25)` | `#DC2626` | Serious red, not dramatic |
| `info-*` | Neutral educational/contextual | `oklch(60% 0.145 230)` | `#0284C7` | Clear blue, discreet |
| `neutral-*` | Surfaces, text, borders, disabled | Tangy White / Tangy Black | — | Comfortable reading |

### Neutral foundation (kept)

- **Tangy White** — `neutral-50` — `#FBF8F7`
- **Tangy Black** — `neutral-950` — `#1A130E`

Neutral steps are built with a warm hue between these extremes, respecting the warm identity proposal.

### Full ramp reference (hex approximations)

| Step | primary | accent | success | warning | danger | info | neutral |
|------|---------|--------|---------|---------|--------|------|---------|
| 50 | `#E8F5F0` | `#F2EEFC` | `#EBF5ED` | `#FCF4EB` | `#FCEEED` | `#FCEEED` | `#FBF8F7` |
| 100 | `#CDE9DD` | `#E5DDFC` | `#D7EBDA` | `#F9E8D6` | `#F8DDDB` | `#F8DDDB` | `#F4EFED` |
| 200 | `#A7D9C5` | `#CFC1F5` | `#B3D9B9` | `#F2D1AD` | `#F9BDB7` | `#F9BDB7` | `#E8E1DE` |
| 300 | `#78C4A7` | `#B49BEA` | `#87C293` | `#EBB678` | `#EC928B` | `#EC928B` | `#D4CBC7` |
| 400 | `#45A985` | `#9675DB` | `#5DAD70` | `#DF9B44` | `#DF6862` | `#DF6862` | `#B0A59F` |
| 500 | `#087F5B` | `#7654C8` | `#16A34A` | `#D97706` | `#DC2626` | `#0284C7` | `#8C817B` |
| 600 | `#066B4D` | `#6342AE` | `#087736` | `#AE6800` | `#AC262A` | `#AE6800` | `#6C605A` |
| 700 | `#05563F` | `#50358F` | `#005820` | `#864B00` | `#861118` | `#864B00` | `#51463F` |
| 800 | `#064532` | `#402C70` | `#003D11` | `#603300` | `#5F050C` | `#603300` | `#362D27` |
| 900 | `#073728` | `#302250` | `#002605` | `#411F00` | `#3F0003` | `#411F00` | `#241C17` |
| 950 | `#04251C` | `#1D1532` | `#001101` | `#200B00` | `#200001` | `#200B00` | `#1A130E` |

### Theme behavior (light & dark)

The same ramps serve both themes; components switch which step they reference:

| Role | Light theme | Dark theme |
|------|-------------|------------|
| Primary action fill | `primary-600` (white text, 7.17 AAA) | `primary-300` (dark text, 7.87 AAA) |
| Accent CTA fill | `accent-500` with **dark text** (8.97 AAA) | `accent-400` with dark text (9.68 AAA) |
| Focus ring | `primary-500` (4.78 AA on light) | `primary-400` (5.46 AA on dark) |
| Deep surface | `primary-950` | `primary-950` |

Accent is always paired with **dark text** (`neutral-950`), never white. Accent-500 on Tangy White fails (1.98) and is never used for text.

## Theme Support

Pencil defines a `mode` theme axis with `light` and `dark` values. Theme-aware semantic aliases are used for shared surfaces and content:

- `$theme-background`
- `$theme-surface`
- `$theme-surface-muted`
- `$theme-text-primary`
- `$theme-text-secondary`
- `$theme-border`
- `$theme-border-subtle`
- `$theme-focus`
- `$theme-on-primary`

Components should reference these aliases for backgrounds, text, borders, and focus whenever the value is not a brand or semantic status color. Brand and feedback scales remain stable between themes; contrast is adjusted through the semantic aliases.

## Typography

| Role | Family | Weight | Use |
|------|--------|--------|-----|
| `font-logo` | Outfit | 700 | Pipe identity and logo only |
| `font-interface` | IBM Plex Sans | 400 / 500 / 600 / 700 | All interface text |
| `font-data` | JetBrains Mono | 400 / 500 | Codes, API keys, metadata, data fields |

- Body text: 16px with 1.5 line-height ratio.
- Labels and controls: 14px unless a component specification says otherwise.
- Headings: 20px to 32px with weight 600 or 700.
- Maximum measure: 65–75 characters per line; never more than two text sizes on a screen; labels use 600 and 700 is reserved for headings; accent never appears in running text, only in state labels.

JetBrains Mono is **OFL-1.1** (free and open source, suitable for commercial use).

## Spacing

Use a 4px base unit:

- `space-1` = 4px, `space-2` = 8px, `space-3` = 12px, `space-4` = 16px, `space-5` = 20px, `space-6` = 24px, `space-8` = 32px, `space-10` = 40px, `space-12` = 48px, `space-16` = 64px.

Top-level component frames in `components.lib.pen` form one row per tier: primitives first, composites second, patterns third. Frames in a row are aligned to the same top edge and separated by exactly 100px; rows are separated by 200px. Each frame lives inside its `Primitives`, `Composites`, or `Patterns` group.

## Shape and Depth

- `radius-sm`: 6px for compact controls.
- `radius-md`: 8px for buttons and fields.
- `radius-lg`: 12px for containers and dialogs.
- `radius-full`: 999px for circular or pill controls.
- Use a 1px neutral border before adding shadow.
- Shadows should be soft and reserved for elevated surfaces.
- `scrim-strong`: `neutral-950` at 70% (`#1A130EB3`) for blocking overlays (Loading, Command Palette, Banner scrim). Dark in both modes.
- `scrim-soft`: `neutral-950` at 35% (`#1A130E59`) for dismissible scrims (Dialog overlay, Sheet backdrop, Sidebar drawer). Dark in both modes.
- `elevation-1`: shadow color `neutral-950` at 14% (`#1A130E24`); low elevation (banners, toast accent bar), typically `0 1px 2px -1px`.
- `elevation-2`: shadow color `neutral-950` at 20% (`#1A130E33`); medium elevation (toasts, drawers, beacons), typically `0 4px 12px -2px`.
- `elevation-3`: shadow color `neutral-950` at 28% (`#1A130E47`); high elevation (modals), typically `0 8px 24px -4px`.

## Focus and Motion Tokens

- Focus ring: 2px, `primary-500` (light) / `primary-400` (dark), with a 2px offset where space allows.
- `motion-fast`: 120ms for hover and press feedback.
- `motion-normal`: 200ms for state changes.
- `motion-slow`: 300ms for overlays and disclosure transitions.
- `ease-standard`: `cubic-bezier(0.2, 0, 0, 1)`.

## Documentation Contract

Each token must state its purpose, valid range or scale, and usage context. Pencil variables and this document must be updated together.
