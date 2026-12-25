# Sheet component

An off-canvas panel that slides over the page for filters, details, and short forms; the mobile and tablet sibling of Dialog. The Pencil documentation frame is `Sheet component` (`Dh8oH`, Composites group) in `pencil/components.lib.pen`. Reusable component: `Sheet` (`C9oa9D`).

## Default component

A right-side Filtros sheet over a job listing page: header with title and close, a form body, and a footer with Limpar and Aplicar filtros, all sitting above a dim backdrop while the page behind stays still.

- Panel: `$radius-lg`, `$theme-surface` fill, soft shadow (`#1A130E33` family) on the exposed edge, full-width with a 320/420/560px max-width cap (side) or 60dvh height with a 560px max-height cap (bottom).
- Header: 14px/700 title in `$theme-text-primary`, a 40px icon-only close button with a named control ("Fechar filtros").
- Body: labelled fields (Input, Checkbox) on `$theme-surface`; scrollable when content exceeds the panel.
- Footer: end-aligned action row — outline Limpar plus primary Aplicar filtros.
- Backdrop: `#1A130E59` dim layer over the page; the page itself never moves.
- Trigger: the default scene opens the sheet from the "Filtros" button in the search row.

## Component variants

Side sets the edge the panel comes from. Size sets the width of a side sheet and the height of a bottom sheet. State covers the bare panel, the header with close, footer actions, and the backdrop.

### Side

- `right` (default) — the panel slides in from the right edge.
- `left` — the panel slides in from the left edge, mirrored content padding.
- `bottom` — the panel slides up from the bottom edge; Size then sets its height.

### Size

- `sm` — max 320px.
- `md` — max 420px; the default.
- `lg` — max 560px.

For side sheets the value is the panel max-width (`width: 100%` capped by the size); for the bottom sheet it is the max-height (`height: 60dvh` capped by the size). The size is fixed for the whole motion transition.

### State

- `default` — the bare panel: page scene only, no header, close, footer, or backdrop.
- `with header + close` — title bar with the close icon button.
- `dismissible + footer` — header plus the Limpar / Aplicar filtros action row.
- `with backdrop` — the full sheet over the dim layer while the page behind stays visible.

## Component properties documentation

Sheet exposes dialog-like semantics: the edge it comes from, its size, and how the user may dismiss it. Every property changes behavior, not only appearance.

| Property | Values | Default | Description |
|---|---|---|---|
| side | right \| left \| bottom | right | Edge the panel slides in from. |
| size | sm \| md \| lg | md | Max width for side sheets, max height for bottom sheets: 320 / 420 / 560 px; fluid below the cap. |
| open | boolean | false | Controlled visibility of the sheet. |
| title | string | - | Header title; wired to `aria-labelledby`. |
| dismissible | boolean | true | Escape and backdrop click close the sheet. |
| backdrop | boolean | true | Shows the dim layer over the page. |
| footer | node | - | Action row at the bottom, e.g. Limpar / Aplicar filtros. |
| onOpenChange | function | - | Called with the next open state on open or dismiss. |

## Component motion documentation

The panel slides in from its edge while the backdrop fades. The page behind never moves, and reduced motion removes the slide entirely.

- Slide: the panel travels from its edge to its final position over 250ms with `cubic-bezier(0.32,0.72,0,1)`; closing plays the same curve in reverse.
- Backdrop: the dim layer fades from 0 to its full opacity over `motion-normal` (200ms), starting with the slide and finishing before it.
- Page: the content behind stays fixed; it does not move, scale, or reflow while the panel is open.
- Size: the panel keeps its final width or height for the whole transition; only its position changes, never its size.
- Reduced motion: with `prefers-reduced-motion` keep only the backdrop fade, or switch straight to the open state with no slide.

## Component a11y documentation

Sheet is a modal dialog that slides in. It must name itself, hold focus, and close in predictable ways on every input type.

- The panel is exposed with `role="dialog"` and `aria-modal="true"` while it is open.
- Focus moves into the sheet on open and is trapped inside until it closes; Tab and Shift+Tab cycle within the panel.
- Focus returns to the element that opened the sheet when it closes; never leave focus on the page behind.
- Escape closes the sheet from any control inside it.
- The backdrop click closes by default; set `dismissible=false` when unsaved input must be protected.
- The visible title labels the dialog through `aria-labelledby`, and the close button carries a name such as "Fechar filtros".
- Background content is inert (`inert` or `aria-hidden`) while the sheet is open, so screen readers stay inside the panel.
- Close and footer controls keep a visible 2px `primary-500` focus ring and AA contrast against the panel surface.
