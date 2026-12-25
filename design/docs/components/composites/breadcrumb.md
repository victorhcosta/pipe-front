# Breadcrumb component

A hierarchical trail that shows the current page's position and lets people jump back to an ancestor. Ancestors are links, the final item is the current page, and separators are decorative. The Pencil documentation frame is `Breadcrumb component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A breadcrumb shows a hierarchical trail from a root section to the current page. Ancestors are links; the final item is the current page and is not interactive. Separators are decorative glyphs placed between items. It is built from the `Breadcrumb` reusable component.

The default trail is `Home / Jobs / Saved searches / Senior Product Designer`, with `Senior Product Designer` as the current page.

## Component variants

Variants are grouped by layout, separator glyph, collapse behavior, and item state. Every cell isolates one decision so it can be reviewed on its own, with example trails rendered horizontally inside full-width cells so separators and spacing stay legible.

### Layout

- **trail** (default) — the full hierarchy from root to current with separators. Use at `md` (768px) and above, and on narrow screens when knowing the position in the hierarchy matters more than vertical economy.
- **back** — a single leading back control labelled with the parent plus the current page. Use below `md`, in deep hierarchies on touch, and inside dialogs or sheets where a row of crumbs would be cramped.

### Separator

- **chevron** (default) — a `chevron-right` glyph between items.
- **slash** — a text `/` between items.
- **arrow** — an `arrow-right` glyph between items.

Separators are decorative and never carry meaning on their own.

### Collapse

- **full trail** — every item is shown root to current.
- **collapsed middle** — intermediate items collapse into an ellipsis item; an ellipsis button expands them in place.
- **truncated long label** — a single label is shortened with an ellipsis while its full name stays available to assistive technology.

### State

- **default link** — an ancestor link in `theme-text-secondary`.
- **hover** — the link shifts to `primary-700` over a `primary-50` pill.
- **current page** — the final item is non-interactive text in `theme-text-primary` and weight 700.
- **disabled ancestor** — an ancestor is kept in the trail but rendered non-interactive at reduced emphasis.

## Component properties documentation

Breadcrumb exposes trail content plus behavior properties. Labels come from the item data; the landmark label is set with `aria-label`. Values marked with an em dash have no default.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `items` | BreadcrumbItem[] | required | Ordered trail from the root section to the current page. |
| `layout` | trail \| back | trail | Full trail with separators (trail) or back control + current page (back). |
| `separator` | chevron \| slash \| arrow | chevron | Decorative glyph placed between items. |
| `collapse` | never \| auto \| always | auto | Collapse middle items when the trail is narrow. |
| `maxItems` | number | 4 | Items shown before the middle collapses into an ellipsis. |
| `current` | boolean | false | Marks the last item as the current page with `aria-current="page"`. |
| `disabled` | boolean | false | Renders an ancestor as non-interactive while keeping it in the trail. |
| `truncate` | number (px) | 240 | Maximum width of a label before it is truncated. |
| `href` | string | — | Native destination for each ancestor link. |
| `onNavigate` | (item) => void | — | Callback for client-side routing without a full page reload. |
| `size` | sm \| md | md | Type scale for links and separators. |
| `ariaLabel` | string | "Breadcrumb" | Accessible name for the nav landmark when more than one exists. |

## Component motion documentation

Motion reinforces hover and focus only. The breadcrumb never moves the layout or hides essential text.

- Hover and focus: link color and background shift over `motion-fast` (120ms) with `ease-standard`; items never translate or resize.
- Focus visibility: the `primary-500` focus ring appears immediately with a 2px offset, so keyboard users are never delayed.
- Overflow collapse: when the middle collapses or expands, the remaining items reflow over `motion-normal` (200ms) with `ease-standard`; there is no marquee or horizontal slide.
- Current page: emphasis is static, so the position in the hierarchy stays readable while neighbouring items animate.
- Layout: `trail` and `back` switch instantly at the breakpoint with no cross-fade; the back control uses the same `motion-fast` (120ms) color and background transition as trail links.
- Reduced motion: with `prefers-reduced-motion` every transition becomes instant, or opacity-only when a fade is needed.

## Component a11y documentation

The trail is a navigation landmark built from an ordered list. The current page and the collapsed middle have dedicated semantics.

- Semantic structure: wrap the trail in a `nav` landmark labelled "Breadcrumb" and render it as an ordered list (`ol`/`li`) so order and count are announced.
- Current page: the final item is plain text marked with `aria-current="page"`; it is not a link and is emphasized beyond color with weight.
- Ancestors: ancestor items are native links with descriptive text; separator glyphs are `aria-hidden` and never announced.
- Collapsed middle: the ellipsis exposes a button with an accessible name such as "Show 3 hidden breadcrumb items" and expands in place.
- Focus and order: DOM order runs root to current; visible focus uses `primary-500` with a 2px offset and follows reading order.
- Contrast: link text meets WCAG 2.1 AA against `theme-surface` in light and dark; disabled ancestors keep a text label rather than relying on color alone.
- Truncation: a visually truncated label keeps its full name as the accessible label, so truncation never changes the announced text.
- Back layout: the back control is a link or button whose accessible name states the destination (for example "Back to Saved searches"); the arrow is decorative and never the only label.
