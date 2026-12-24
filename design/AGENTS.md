---
name: pipe Design System
version: 2.0.0
description: A design system focused on career companionship, confidence, and growth.
---

## Overview
pipe is a career companion tool that aims to convey confidence, clarity, and evolution. The aesthetic combines approachable modernity with the energy of human development — never corporate-rigid.

## Source of Truth

The detailed token contract lives in `docs/design-tokens.md`. Motion, component, and accessibility rules live in `docs/motion-guidelines.md`, `docs/component-guidelines.md`, and `docs/a11y-guidelines.md`.

The Pencil source is `pencil/components.lib.pen`. Its documentation frames must mirror the Markdown documents. Any change to a token, property, state, motion rule, or accessibility rule must update both representations in the same change.

The brand identity contract lives in `docs/brand.md`, and its Pencil source is `pencil/brand.pen`. The same synchronization rule applies to both files.

## Colors

- **Primary:** emerald, the main brand and default action family. Base: `primary-500` `oklch(43% 0.16 160)` / `#087F5B`.
- **Accent:** violet, used sparingly for emphasis and positive energy. Base: `accent-500` `oklch(60% 0.22 285)` / `#7654C8`. Always paired with dark text (`neutral-950`).
- **Semantic:** Success, Warning, Danger, Info, and Neutral are functional feedback families, not replacements for the brand colors.

All color families use the Tailwind-style `50` through `950` scale, built in OKLCH for perceptual uniformity. State mapping is documented in `docs/color-usage.md`. Neutral foundation keeps Tangy White (`#FBF8F7`) and Tangy Black (`#1A130E`).

Pencil uses a `mode` theme axis with `light` and `dark` values. Shared surfaces, text, borders, and focus must use the theme-aware semantic aliases documented in `docs/design-tokens.md`.

## Storage Rules

- `pencil/components.lib.pen`: reusable components, visual variants, token variables, and mirrored Pencil documentation.
- `pencil/brand.pen`: the brand manual booklet, the logo asset board, and the mirrored brand documentation.
- `pencil/scripts/`: Code on Canvas scripts for parameterized or motion-oriented visuals.
- `docs/`: canonical written tokens, component contracts, motion rules, and accessibility rules.
- `decisions/`: durable design decisions and rationale.
- `exports/`: generated visual assets only.
- `README.md`: directory map and entry points, not the token contract.

## Synchronization Rules

- Keep Pencil and Markdown documentation synchronized in the same change.
- Prefer Markdown for complete implementation contracts and Pencil for visual examples plus readable summaries.
- Do not add a component variant to Pencil without documenting its property, state, motion, and accessibility behavior.
- Before finishing a change, verify that no Pencil frame is clipped and that the matching Markdown section exists.

## Typography

- **Outfit 700:** visual identity and logo only.
- **IBM Plex Sans 400 / 500 / 600 / 700:** all interface text.
- **JetBrains Mono 400 / 500:** codes, API keys, metadata, and data fields (OFL-1.1, free and open source).

## Component Scope

Components are grouped into tiers by role, not by name:

- **Primitives** are HTML-adjacent building blocks with a native element or a single behavior. They form the first row.
- **Composites** assemble primitives into a larger, self-contained unit. They form the second row.
- **Patterns** are page-level regions and shells that repeat across pages, such as page headers and footers. They form the third row.

A component belongs to exactly one tier, chosen by its role rather than its size.

## Canvas Layout

- Top-level component frames form one row per tier, in order: primitives, composites, patterns.
- Frames in a row are aligned to the same top edge and separated by exactly 100px.
- Rows are separated by 200px.
- Each component frame lives inside its tier group, `Primitives`, `Composites`, or `Patterns`; never leave a component frame ungrouped at the document root.

## Brand Manual

`pencil/brand.pen` holds a paginated booklet, not a component library.

- Pages are 1440 × 1024 and are laid out three per row, separated by 80px horizontally and 80px vertically.
- The booklet is bilingual PT/EN. Every section exists in Portuguese and in English on consecutive pages, with the same section number and the same graphic system.
- A page frame carries a section-coloured spine, a section header, a hairline rule, the body and a footer.
- The `Brand assets` frame is the logo asset board: one cell per logo configuration, with a surface that matches the intended background.
- Export the booklet to `exports/brand-manual/brand-manual.pdf` and the logo board to `exports/logo/` whenever the identity changes.
- Export favicons (`exports/favicon/favicon.ico` with 16/32/48 embedded, plus `favicon-16.png`, `favicon-32.png`, `favicon-48.png`) whenever the icon mark changes.
- The booklet covers eight chapters: essence, logo, color, typography, voice, iconography and imagery, applications (including the four business-card variants, the four email-signature variants and the three brand patterns), and governance.
