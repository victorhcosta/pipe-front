# Tooltip component

A short label that appears on hover or focus to describe a trigger. Brief text only, never interactive content, with an optional title and shortcut. The Pencil documentation frame is `Tooltip component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A compact bubble on `neutral-900` with `radius-md`, 8x12px padding (`$space-2`/`$space-3`), and a 4px (`$space-1`) gap between lines. The text is 12px in `neutral-50`. A title and a shortcut line are hidden when unused. Tooltips are non-interactive.

## Component variants

Variants are grouped into placement, type, size, and state.

### Placement

- **top** (default) — bubble above the trigger.
- **bottom** — bubble below the trigger.
- **left** — bubble to the left of the trigger.
- **right** — bubble to the right of the trigger.

`offset` sets the gap (8px by default).

### Type

- **text** — a single label line.
- **with title** — a bold title line above the label.
- **with shortcut** — a shortcut line below the label.

### Size

- **auto** — the bubble fits its content on one line.
- **max-width** — `min(240px, calc(100vw - 16px))`; longer text wraps.

### State

- **hidden** — only the trigger is shown.
- **visible** — the trigger plus the anchored bubble.
- **disabled trigger** — a disabled trigger never shows a tooltip.

## Component properties documentation

Tooltip has no visible box of its own layout; it is a small non-interactive bubble anchored to a trigger. Set placement, content, and timing through the documented properties.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `placement` | top \| bottom \| left \| right | top | Where the bubble anchors to the trigger. |
| `content` | text \| title + text \| text + shortcut | text | Optional title line and shortcut line around the label. |
| `maxWidth` | auto \| number (px) | auto | Caps the bubble width; longer text wraps. |
| `offset` | number (px) | 8 | Distance between the trigger and the bubble. |
| `delay` | number (ms) | 200 | Wait before the bubble appears on hover. |
| `openOn` | hover \| focus | hover + focus | Inputs that reveal the tooltip. |
| `disabled` | boolean | false | A disabled trigger never shows a tooltip. |
| `role` | tooltip | tooltip | The bubble is exposed as a tooltip for the trigger. |

## Component motion documentation

The bubble is quiet and quick: a short fade with a small shift from the anchor side. Nothing else on the page moves.

- Open: the bubble fades from 0 to 100% opacity over `motion-fast` (120ms) with `ease-standard`, with a 4px shift from the anchor side.
- Close: the bubble fades out over `motion-fast` (120ms) with `ease-standard`; no shift on exit.
- Delay: appear after a short hover delay (about 200ms); show immediately on keyboard focus.
- Size: the bubble never animates its size; it appears at its final size.
- Reduced motion: with `prefers-reduced-motion` the bubble appears and disappears with no transition.

## Component a11y documentation

Tooltip names or clarifies a trigger on hover and focus. It must describe the control, never hold the control's only name.

- The trigger points to the bubble with `aria-describedby`; the bubble has `role="tooltip"`.
- The bubble is not focusable and holds no interactive content.
- It shows on both hover and keyboard focus, and hides on blur, pointer leave, or Escape.
- Pair it with the trigger's accessible name: the visible label stays on the control.
- Content is supplemental; never put essential-only information in a tooltip.
- Text keeps contrast against `neutral-900` and is not a color-only signal.
- On touch, where hover does not exist, provide a visible alternative.
- Keep text brief; screen readers read it as a description, so avoid long paragraphs.
- Do not attach a tooltip to a disabled control; disabled controls are not focusable.
