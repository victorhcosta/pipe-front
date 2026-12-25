# Toolbar component

A horizontal bar that groups search, filters, and primary actions above content such as a Table. It keeps list controls in one place and adapts to narrow viewports by wrapping or collapsing. The Pencil documentation frame is `Toolbar component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A `theme-surface` bar with a 1px bottom border: a search Input on the leading edge, two filter selects, a result count, and a trailing action pair (ghost + primary Button). Controls use the md density (40px) and the bar pads its content with `space-4`.

## Component variants

Content and state are independent axes: content chooses which regions exist, and state shows the default bar, an active-filter bar, and the compact mobile form.

### Content

- **filters only** — selects and the count, for simple lists.
- **search + filters** (default) — adds the search field.
- **with actions** — adds actions; the primary action sits at the trailing edge.
- **sticky** — the bar sticks under the page header while content scrolls.

### State

- **default** — no active filters; the count reflects the full set.
- **active filters** — applied filters render as removable chips and the count reflects the filtered set.
- **compact (mobile)** — below `md` the search stays full width and the remaining controls collapse into a single Filters button with a count badge.

## Component properties documentation

Toolbar is a labelled region that composes Input, select, Chip, and Button primitives. Search, filters, and actions are controlled through the documented properties.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `search` | input props \| false | - | Search input props; `false` hides the field. |
| `filters` | Filter[] | `[]` | Filter definitions: label, options, value, onChange. |
| `count` | number \| string | - | Result count shown next to the filters. |
| `actions` | node \| node[] | - | Trailing or leading actions; the primary action belongs here. |
| `sticky` | boolean | false | Sticks the bar under the page header. |
| `density` | md \| sm | md | Control height inside the bar. |

## Component motion documentation

The toolbar itself is still; only its contents change, and those changes are brief.

- Chip add and remove: filter chips fade in and shift 4px over `motion-fast` (120ms) with `ease-standard`; the bar height follows over `motion-normal` (200ms).
- Sticky: the bottom border and shadow appear instantly when the bar becomes sticky; no animation runs while scrolling.
- Count: the result count updates instantly; digits are never animated one by one.
- Reduced motion: with `prefers-reduced-motion` chip and height changes are instant.

## Component a11y documentation

A toolbar is a labelled control region for the content below it, not a banner.

- The bar is a labelled region, such as `aria-label="List controls"`; the search field sits inside a `role="search"` landmark.
- Filters are real buttons or selects with visible labels; applied chips are buttons named "Remove filter Stage".
- The count is part of the region label or a polite live region so result changes are announced.
- The compact Filters button exposes `aria-expanded`, and the count badge is part of its accessible name, such as "Filters, 2 applied".
- Tab order follows the visual order: search, filters, count, then actions.
- Focus uses the 2px `primary-500` ring and stays visible on every control.
