# Beacon component

A small attention dot that sits on a trigger — nav icon, avatar corner, or button — to signal something new or pending, with an optional halo ring. The Pencil documentation frame is `Beacon component` in `pencil/components.lib.pen` (in the `Primitives` group).

## Default component

An 8px dot in `primary-600` (md size, brand color) on a 20x20 layer that sits at the trigger corner. The halo and pulse rings stay hidden until a state needs them; the plain dot is the default. The dot shadow uses the `$elevation-2` shadow color.

## Component variants

Variants are grouped into color, size, and state. Each group varies one axis only.

### Color

- **brand** (default) — `primary-600`, the emerald brand family.
- **success** — `success-600`, for positive or completed signals.
- **warning** — `warning-600`, for caution signals.
- **danger** — `danger-600`, for destructive or blocking signals.
- **neutral** — `neutral-500`, for quiet, informational presence.

### Size

- **sm** — 6px dot, for dense contexts such as table rows.
- **md** (default) — 8px dot, the standard size on nav icons and buttons.
- **lg** — 10px dot, for empty states or prominent callouts.

Use the `sm`, `md`, and `lg` size tokens; never a bare `s`.

### State

- **static** (default) — the plain dot, no rings.
- **with halo ring** — a fixed 16px ring around the dot for emphasis.
- **pulsing** — the halo ring animates over a 1600ms cycle; shown here as the static frame of the ring.

## Component properties documentation

Beacon is a 20x20 layer that sits on a trigger corner and has no label of its own. Set the color family, dot size, and ring state through the documented properties.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `color` | brand \| success \| warning \| danger \| neutral | brand | Semantic color family of the dot. |
| `size` | sm \| md \| lg | md | Dot diameter: 6px, 8px, or 10px. |
| `state` | static \| halo \| pulse | static | Plain dot, halo ring, or pulsing ring. |
| `pulseDuration` | number (ms) | 1600 | Length of one pulse cycle. |
| `label` | string \| none | none | Text alternative when the beacon carries meaning. |
| `hidden` | boolean | false | Removes the dot without changing the trigger. |
| `offset` | number (px) | -4 | How far the dot sits outside the trigger corner. |
| `decorative` | boolean | true | Marks the dot aria-hidden when it adds no meaning. |

## Component motion documentation

The beacon is quiet by default: a static dot with no movement. The only motion is an optional soft pulse ring, and reduced motion replaces it with the static dot.

- Pulse: the halo ring scales from 1 to 2.2 while its opacity falls from 60% to 0 over 1600ms with ease-out, then restarts; the dot itself never moves.
- Dot: the dot is static; it changes color or size only when its properties change, over `motion-normal` (200ms) with `ease-standard`.
- Color change: a switch between color families crossfades the dot over `motion-fast` (120ms) so it never pops.
- Reduced motion: with `prefers-reduced-motion` the pulse ring is removed and the static dot stays; meaning must remain readable from the trigger text.
- Nothing else on the page moves; never flash the dot or run a cycle faster than 1600ms.

## Component a11y documentation

The beacon supplements the trigger; it must never be the only carrier of the information it signals.

- A decorative beacon is `aria-hidden="true"`; it repeats information the trigger already exposes.
- When the beacon is meaningful, provide a text alternative (for example "2 new notifications") tied to the trigger with `aria-describedby` or an sr-only label inside the control.
- Never rely on color alone: pair the dot with text, a count, or an icon plus an accessible label.
- The dot is not focusable and never takes pointer events; focus stays on the trigger.
- Contrast: verify each semantic 600 step against the actual surface it sits on, in both light and dark mode.
- With `prefers-reduced-motion` the pulse stops and the static dot keeps the same text alternative.
- Do not expose the halo or pulse ring as separate nodes; screen readers announce the trigger once.
