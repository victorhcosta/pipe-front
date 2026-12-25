# ADR 0002: Color System

## Status
Accepted

## Context
Definition of colors that represent the brand and ensure accessibility and contrast in the interface. Colors are built in OKLCH for perceptual uniformity (consistent lightness across hues, no muddy mid-tones). The structure (family names and 50–950 scale) is kept from the previous system; only the actual hues change.

## Decision
We use an emerald (`primary-500`: `oklch(43% 0.16 160)`, `#087F5B`) as the primary family, and a violet (`accent-500`: `oklch(60% 0.22 285)`, `#7654C8`) as the complementary accent family.
- Each family is represented by an OKLCH-based scale from `50` to `950`.
- Functional feedback uses separate `success`, `warning`, `danger`, `info`, and `neutral` families.
- Tangy White (`#FBF8F7`) and Tangy Black (`#1A130E`) are kept as the neutral foundation.
- Accent always carries dark text (`neutral-950`); `accent-500` on Tangy White never carries text.
- Exact hex values for every step live in `docs/design-tokens.md`.

## Consequences
Primary remains dominant, secondary provides professional contrast, and accent is used sparingly for emphasis and positive energy. OKLCH ramps ensure perceptual uniformity across light and dark themes. State mappings live in `docs/color-usage.md`.
