# Page footer component

The bottom region of a page: secondary navigation, legal, locale, and supporting links.

## Default component

A full-width bottom region with a brand blurb, three labelled link columns, a locale selector, and legal. It is the contentinfo landmark and the last region on the page.

The default example uses `$theme-surface` with `$radius-md`, a 1px `$theme-border-subtle` border, 32px padding, and a 28px vertical gap.

The preview shows two example pages side by side: a Desktop example with the footer below a hero block, and a Mobile example where the link columns stack vertically above the divider and the locale/copyright row.

- Brand block (240px): the "Guiar" wordmark as `$font-logo` 800 text and a blurb in `$theme-text-secondary` at 13px with 1.5 line-height: "Seu plano de desenvolvimento de carreira, com metas, evidências e revisões em um só lugar."
- Three labelled link columns (192px each) — Produto (Início, IDP, Metas, Reflexão), Recursos (FAQ, Guia de início), and Legal (Termos de Uso, Privacidade, Cookies, Acessibilidade) — with a 13px 700 `$theme-text-primary` heading and 13px `$theme-text-secondary` links.
- A 1px `$theme-border-subtle` divider.
- A bottom row with `justifyContent: space_between`: a locale pill (globe icon, "Português (BR)", chevron-down) and the copyright "© 2026 Guiar" at 12px.

## Component variants

Type sets the layout and composition adds the locale block on top of the link columns. Theme (light/dark) is not a footer variant: the mode comes from the app (macro) through the `$theme-*` aliases. Every footer stays one contentinfo landmark; only its contents change. Cells are stacked vertically, one variant per row, each rendering the footer at full width.

### Type

- **full multi-column** — wordmark, the three labelled link columns (Produto, Recursos, Legal), divider, and a bottom locale/copyright row.
- **compact single row** — wordmark on the left, inline links through the middle, copyright on the right, all on one line.
- **minimal legal-only** — a single row with only the locale selector and copyright.

### Composition

- **links** (default) — the brand block plus the three labelled link columns above the divider.
- **locale** — promotes the locale selector block ("Português (BR)") in the bottom legal row alongside the copyright.

## Component properties documentation

Page footer composes navigation and legal content. It exposes layout and content properties rather than visual flags; every block is optional.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| type | full \| compact \| minimal | full | Layout of the region. |
| composition | links \| locale | links | Optional locale block added on top of the link columns. |
| brand | text \| hidden | text | Show the Guiar wordmark and blurb. |
| columns | string list | See content | Link groups rendered as labelled nav regions (Produto, Recursos, Legal). |
| locale | string | Português (BR) | Locale selector label shown in the bottom row; hidden when empty. |
| legal | node | See content | Bottom legal row: locale and copyright. |
| landmark | region | contentinfo | Wrapping landmark role. |

## Component motion documentation

The footer is a quiet, always-present region. Only its interactive children move, and all motion is optional.

- Page footer is static: it never enters, exits, or auto-updates.
- Links and controls use motion-fast (120ms) with ease-standard for hover and focus color changes.
- Locale and any disclosure follow motion-normal (200ms); overlays follow motion-slow (300ms).
- Under prefers-reduced-motion, replace transitions with an immediate state change.
- No layout animation: column count and content never animate on resize.

## Component a11y documentation

Page footer is the page's contentinfo landmark and the last stop in the tab order. Its nav groups keep their own accessible names.

- Wrap the region in the contentinfo landmark (footer element); exactly one per page.
- Give each link group a nav element with an accessible name from its heading (Produto, Recursos, Legal), or a heading followed by a list.
- Focus order follows DOM order: brand, Produto, Recursos, Legal, locale, then the legal row.
- Locale exposes its current value and is operable by keyboard with arrow keys.
- Link text and metadata meet WCAG 2.1 AA contrast through the `$theme-*` aliases; the theme mode is set by the app (macro), not by the footer.
- The Guiar wordmark is text, not an image, so it is announced and selectable.
- Visible focus uses the 2px primary-500 ring with a 2px offset.
- Do not rely on color alone for hover; underline links on hover and focus.
