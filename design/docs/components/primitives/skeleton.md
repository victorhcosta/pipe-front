# Skeleton component

A placeholder that preserves layout while content loads. Text lines, circles, and blocks, with a shimmer or pulse animation and a static variant for reduced motion. The Pencil documentation frame is `Skeleton component` in `pencil/components.lib.pen`.

## Default component

A `neutral-200` shape with `radius-sm` and a subtle shimmer that sweeps a lighter highlight. The shape and radius change per type; the fill stays `neutral-200` so it reads as a placeholder, not content.

## Component variants

Variants are grouped into type, size, animation, and composition.

### Type

- **text** (default) — a line of text; stack a few with varied widths for a paragraph.
- **circle** — avatar or icon placeholder.
- **rect** — blocks for media, charts, or thumbnails.

### Size

Sizes set the line height and the circle diameter. Match the real content so nothing shifts when it loads.

- **sm** — 8px line, 32px circle.
- **default** — 12px line, 48px circle.
- **lg** — 16px line, 64px circle.

### Animation

- **shimmer** (default) — a moving highlight over `neutral-200`.
- **pulse** — opacity fades in and out; quieter than shimmer.
- **none** — static fill; required under `prefers-reduced-motion`.

### Composition

Compose shapes to mirror the real layout so the page does not shift when content arrives.

- **opportunity card** — a media block with a title and two lines.
- **contacts list** — repeated rows of a circle and two lines with varied widths.
- **profile summary** — a heading line with a short paragraph.

## Component properties documentation

Skeleton is decorative. Hide it from assistive technology and announce loading status once, not per shape.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | text \| circle \| rect | text | Shape of the placeholder. |
| `animation` | shimmer \| pulse \| none | shimmer | Movement. `none` is required under `prefers-reduced-motion`. |
| `width` | number \| fill_container | fill_container | Placeholder width; match the real content. |
| `height` | number \| variable | 12 | Placeholder height. |
| `radius` | token | radius-sm | Corner radius. Use `radius-full` for circles. |
| `lines` | number | - | Convenience for a stack of text lines of varied width. |
| `ariaLabel` | string | Loading | Status text for the surrounding live region; the shape itself is `aria-hidden`. |
| `as` | div \| span | div | Inline span for text lines inside a paragraph. |

## Component motion documentation

The shimmer is a slow, low-contrast loop. It must never be required to understand loading, and it stops under reduced motion.

- Shimmer sweeps a highlight across the shape in a loop of about 1.2s to 1.6s; keep it linear and low contrast.
- Pulse fades the whole shape between roughly 40% and 100% opacity over the same duration.
- Use one animation per view; do not mix shimmer and pulse.
- Under `prefers-reduced-motion`, use `animation: none` (a static `neutral-200` fill) for every skeleton.
- Never speed the loop up for urgency; a fast shimmer reads as a glitch or an error.

## Component a11y documentation

Skeleton is decorative; it must not be announced as content, and the loading state is announced once.

- Mark each skeleton shape `aria-hidden="true"`; it carries no information.
- Announce loading once through a live region (for example `aria-busy="true"` with a visually hidden "Loading"), not per shape.
- Never put real text inside a skeleton; a placeholder must not be read.
- Replace the skeleton in place when content arrives; do not move focus or scroll position.
- Match the skeleton to the final size and position so the layout does not shift on load (important for reflow and screen magnifiers).
- Respect `prefers-reduced-motion` and render the static variant; the loading meaning is unchanged.
- Do not rely on the shimmer to indicate progress; when a determinate value exists, use a Progress component with a real `aria-valuenow`.