# Pagination component

Navigates multi-page lists with a results summary, numbered pages, previous and next controls, and an optional page-size selector.

Pencil source: `pencil/components.lib.pen` → `Pagination component` (`PZjKP`, Composites). Reusable component: `Pagination` (`apErK`).

## Default component

The numbered type at the bottom of a data list. The left side shows the visible range against the total; the right side groups 36px page buttons with a stroked surface, the current page filled `primary-600` with `$theme-on-primary` text, and chevron navigation buttons at each end.

- Bar: `$theme-surface` fill, `$theme-border-subtle` 1px stroke, `$radius-md`, padding 12×16px, summary left and controls right.
- Summary: 14px `$theme-text-secondary`, e.g. "1–10 of 87 results". Always visible when `showSummary` is on; never replaced by the page count alone.
- Page buttons: 36×36px, `$radius-md`, `Urbanist` 14px 600; default pages use `$theme-surface` with a `$theme-border-subtle` stroke; disabled chevrons use `$neutral-300` icons.

## Component variants

Types change the control layout, states change which buttons are enabled, and sizes change control density. Mutually exclusive types and sizes are never combined in one sample.

### Type

- `numbered`: summary plus full page list with ellipsis when needed.
- `compact`: summary plus Previous and Next text buttons only, for dense or mobile contexts.
- `with-page-size`: numbered controls plus a "per page" select on the left of the page list.

### State

- First page: Previous disabled (neutral-300 icon, subtle border).
- Middle page: both arrows enabled, current page in the middle of its siblings.
- Last page: Next disabled.
- Many pages: middle pages collapse behind a non-interactive ellipsis; first page, last page, and `siblingCount` neighbors stay visible.

### Size

- `default`: 36px controls, 14px text.
- `sm`: 28px controls, 13px text, for compact tables.

## Component properties documentation

| Property | Values | Default | Description |
|---|---|---|---|
| type | numbered \| compact \| with-page-size | numbered | Layout of the controls; compact shows only previous and next. |
| currentPage | number ≥ 1 | 1 | Active page; rendered filled and exposed with `aria-current="page"`. |
| totalItems | number ≥ 0 | required | Total results; drives the summary text and the page count. |
| pageSize | number > 0 | 10 | Items per page; recomputes the visible range and page count. |
| pageSizeOptions | number[] | [10, 25, 50] | Options of the page-size select, only for the with-page-size type. |
| siblingCount | number ≥ 1 | 1 | Pages kept around the current page before collapsing to ellipsis. |
| showSummary | boolean | true | Shows the "1–10 of 87 results" range label on the left. |
| size | default \| sm | default | default uses 36px controls and 14px text; sm uses 28px controls and 13px text. |
| disabled | boolean | false | Disables every control, including the page-size select. |
| ariaLabel | string | "Pagination" | Accessible name of the navigation landmark. |

## Component motion documentation

Pagination motion is minimal: state feedback only, no sliding between pages. Page changes swap list content instantly; the controls themselves never move.

- Hover: page and arrow buttons transition background and border over `motion-fast` (120ms) with `ease-standard`.
- Press: the same 120ms transition darkens the button fill; no scale or shift is applied.
- Current page change: only fills and content swap; the bar never slides or translates.
- Focus ring appears immediately, without animation, so keyboard users get instant feedback.
- `prefers-reduced-motion`: replace the 120ms color transitions with immediate state changes.

## Component a11y documentation

Pagination is a navigation landmark, not a toolbar. Every page is a named link or button, and position in the list is always communicated in text, never by color alone.

- Render as a `nav` landmark with an accessible name: `aria-label="Pagination"`, localized per page context.
- Each page control exposes a clear name, e.g. "Go to page 3"; the current page carries `aria-current="page"`.
- Previous and next are labelled "Go to previous page" / "Go to next page", never icon-only.
- Ellipsis gaps are non-interactive text hidden from assistive technology with `aria-hidden="true"`.
- Disabled arrows at the list edges use the native `disabled` attribute so they are skipped in the tab order.
- Focus is always visible: 2px `primary-500` ring with a 2px offset on every page, arrow, and select control.
- The results summary is plain text announced naturally; after a page change, keep focus on the activated control.
- All interactive controls meet WCAG 2.1 AA contrast, including disabled and current-page states.
