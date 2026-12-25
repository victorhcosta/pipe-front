# Progress component

A bar or ring that shows how far a task has advanced. Linear and circular, determinate and indeterminate, with an optional label and numeric legend. The Pencil documentation frame is `Progress component` in `pencil/components.lib.pen`.

## Default component

A full-width track (`radius-full`) on `neutral-200` with a `primary-600` fill. The track always shows the maximum boundary. The label and percent sit above and may be hidden.

## Component variants

Variants are grouped into type, size, state, and anatomy.

### Type

- **linear** (default) — horizontal bar for flows and inline tasks.
- **circular** — ring for scores, uploads, and compact spaces; exposes the same values as the linear type.

### Size

Sizes set the bar thickness for linear and the ring diameter for circular.

- **sm** — 4px bar, 48px ring.
- **default** — 8px bar, 72px ring.
- **lg** — 12px bar, 96px ring.

### State

- **in-progress** — `primary-600` fill.
- **success** — `success-600` fill when complete.
- **warning** — `warning-500` fill for attention.
- **danger** — `danger-600` fill on failure.
- **indeterminate** — animated fill for unknown duration; always carries a text status.

### Anatomy

The label and percent are optional; the track always shows the maximum. A legend can state the raw count.

- **label + value** — a title and a percentage above the bar.
- **bar only** — the track and fill with no header.
- **with legend** — the bar plus a plain-text count (for example "3 of 5 milestones complete").

## Component properties documentation

Progress exposes `role="progressbar"`. Determinate sets `aria-valuenow`; indeterminate omits it and needs a text status.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | linear \| circular | linear | Bar, or ring for compact spaces. |
| `size` | sm \| default \| lg | default | Bar thickness, or ring diameter. |
| `value` | number | 0 | Current value between 0 and `max`. |
| `max` | number | 100 | Maximum value; the full track. |
| `indeterminate` | boolean | false | Unknown duration; the bar animates and `aria-valuenow` is omitted. |
| `status` | in-progress \| success \| warning \| danger | in-progress | Semantic color of the fill. |
| `label` | string | - | Visible label; also part of the accessible name. |
| `showLabel` | boolean | true | Show the label above the bar. |
| `showValue` | boolean | true | Show the numeric value above the bar. |
| `formatValue` | function | - | Formats the displayed and announced value (for example "60%"). |
| `ariaLabel` | string | - | Accessible name when there is no visible label. |

## Component motion documentation

Determinate progress moves smoothly toward the goal; indeterminate progress loops. Both stop under reduced motion.

- Determinate fill width animates over `motion-normal` (200ms) with `ease-standard`; it grows, never jumps.
- Indeterminate sweeps a segment in a loop of about 1.2s to 1.8s; keep it linear and low contrast.
- Do not pulse the color on a status change; a color transition over `motion-fast` is enough.
- Under `prefers-reduced-motion`, replace indeterminate motion with a static state and lean on the text percentage for determinate.
- Never flash or strobe; a fast loop reads as an error.

## Component a11y documentation

Progress is a status; the value must be available as text and announced without spam.

- Use `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, and `aria-valuenow` for determinate progress.
- For indeterminate progress, omit `aria-valuenow` and expose a text status such as "Loading".
- Give the bar an accessible name from the visible label or `aria-label`.
- Do not rely on the fill color alone; show the percentage or a status word as text.
- Announce changes politely and throttle them; update a live region at milestones (25%, 50%, 75%) rather than on every tick.
- The circular type exposes the same role and values as the linear type.
- Keep the numeric value as the primary signal; the bar is a visual reinforcement.
- When the task completes, update the label and status (for example to "Done" or "Failed") so color is not the only change.