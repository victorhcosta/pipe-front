# Slider component

A native range input for choosing a value or a range along a track. Supports single and dual-thumb, with an optional value label and scale marks. The Pencil documentation frame is `Slider component` in `pencil/components.lib.pen`.

## Default component

A 4px rail (`radius-full`) on `neutral-200` with a `primary-600` fill and a 16px white thumb with a soft shadow. The value label sits above; the min and max marks use 12px `neutral-500`. A second thumb is hidden for the dual-thumb range.

## Component variants

Variants are grouped into type, size, and state.

### Type

- **single** (default) — one value; a single draggable thumb.
- **range** — two thumbs select a minimum and a maximum; the fill spans between them.

### Size

Sizes set the rail thickness and the thumb together. The touch target stays at least 24px.

- **sm** — 3px rail, 14px thumb, 11px marks.
- **default** — 4px rail, 16px thumb, 12px marks.
- **lg** — 6px rail, 20px thumb, 13px marks.

### State

- **default** — `neutral-200` rail, `primary-600` fill, white thumb.
- **hover** — thumb border becomes `primary-500`.
- **focus** — 2px `theme-focus` ring on the thumb.
- **dragging** — the thumb enlarges; a value tooltip can follow the thumb at runtime.
- **disabled** — muted rail and thumb; not interactive.
- **invalid** — `danger-500` fill and thumb border plus the `error` message below with a `circle-alert` icon (for example `"Value must be within range"`).

## Component properties documentation

Slider maps to the native `<input type="range">`. A dual-thumb range uses two inputs or a labelled slider pair; every thumb needs its own accessible name.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | single \| range | single | One thumb, or two thumbs for a minimum and maximum. |
| `size` | sm \| default \| lg | default | Rail thickness and thumb size. |
| `min` | number | 0 | Minimum value. Native `min`. |
| `max` | number | 100 | Maximum value. Native `max`. |
| `step` | number | 1 | Keyboard and drag increment. Native `step`. |
| `value` | number \| number[] | - | Controlled value. Array for range. |
| `defaultValue` | number \| number[] | - | Uncontrolled initial value. |
| `label` | string | - | Visible label; also the accessible name. |
| `showValue` | boolean | true | Shows the current value as text next to the label. |
| `showScale` | boolean | false | Shows the min and max marks below the track. |
| `formatValue` | function | - | Formats the displayed and announced value (for example "50%"). |
| `disabled` | boolean | false | Native disabled. |
| `required` | boolean | false | Native required. |
| `name` | string | - | Form field name. |
| `error` | string | - | Error message shown below. Sets `aria-invalid` and links the message. |
| `onValueChange` | function | - | Called continuously while the value changes. |
| `onChange` | function | - | Called when the interaction ends with the final value. |

## Component motion documentation

The thumb tracks the pointer directly; only secondary affordances animate.

- While dragging, the thumb and fill follow the pointer 1:1 with no easing.
- Hover and focus change the thumb border over `motion-fast` (120ms) with `ease-standard`.
- A keyboard step moves the thumb immediately; do not animate the value change.
- The value label and any tooltip update in the same frame as the thumb.
- Reduced motion: keep the direct drag and drop all transitions on secondary affordances.

## Component a11y documentation

Slider is a native range control; the value must be available as text, not only as position.

- Use the native `<input type="range">`; wrap it in a label or connect with `aria-labelledby`.
- Expose slider semantics with `aria-valuemin`, `aria-valuemax`, and `aria-valuenow`; use `aria-valuetext` for formatted values such as "50%".
- Keyboard: Arrow keys step by `step`; PageUp and PageDown move by a larger step; Home and End jump to the minimum and maximum.
- Show the current value as visible text (`showValue`) so it is not conveyed by thumb position alone.
- For a dual-thumb range, give each thumb its own accessible name (for example "Minimum" and "Maximum") and keep the two values distinct.
- Never communicate the value through color alone; the fill, thumb position, and text together carry it.
- Invalid sets `aria-invalid` and links the message with `aria-describedby`.
- Disabled uses the native disabled attribute and removes the control from the tab order.
- Keep a touch target of at least 24px for the thumb.