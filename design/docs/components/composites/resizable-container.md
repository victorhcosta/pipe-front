# Resizable container component

A split pane with a draggable divider between two panels, used for editor and preview layouts, with pointer and keyboard resizing between min and max bounds. The Pencil documentation frame is `Resizable container component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

Two panels share one container: a form panel on the left and a live preview on the right. Drag the divider, or focus it and use the arrow keys, to resize. The divider keeps each panel between a min and a max size. The default example is a goals editor split — the form panel holds the goal fields and the preview panel shows the live result.

## Component variants

Variants are grouped into direction, size, and state.

### Direction

- **horizontal** (default) — panels sit side-by-side; the divider is a vertical bar.
- **vertical** — panels are stacked; the divider is a horizontal bar.

Direction sets `aria-orientation` on the divider.

### Size

- **default** — an 8px divider with a 2px grip line.
- **sm** — a 4px divider for denser layouts.

There is no bare `s` value.

### State

- **default** — the divider rests between the min and max bounds.
- **collapsed left panel** — the left panel collapses to zero and the divider docks at the edge.
- **at min width** — the first panel sits at `minSize`; the divider cannot move further.
- **at max width** — the first panel sits at `maxSize`; the divider cannot move further.
- **divider hovered** — the divider surface lifts to the surface color and the grip line strengthens to `neutral-400`.
- **divider focused** — the focused divider shows the focus ring (`primary-500`, 2px, outer).

## Component properties documentation

Resizable container exposes panel arrangement, divider sizing, bounds, and collapse behavior. Values are semantic; the layout math stays in the implementation.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `direction` | horizontal \| vertical | horizontal | Panels sit side-by-side or stacked. Sets `aria-orientation` on the divider. |
| `size` | default \| sm | default | Divider thickness: 8px hit area by default, 4px for sm. Never a bare `s`. |
| `defaultSize` | number \| percentage | 50% | Initial size of the first panel before any user resize. |
| `minSize` | number | 200 | Minimum size of the first panel. The divider stops here and Home snaps to it. |
| `maxSize` | number | 480 | Maximum size of the first panel. The divider stops here and End snaps to it. |
| `collapsible` | boolean | true | Whether a panel may collapse to zero when dragged or resized to its edge. |
| `disabled` | boolean | false | Disables dragging and keyboard resizing on the divider; focus is still allowed. |

## Component motion documentation

Dragging follows the pointer with no easing. Keyboard steps animate briefly, and reduced-motion users get an instant resize.

- Drag: while the pointer is down, the divider and both panels follow it 1:1 with no easing and no delay.
- Keyboard resize: arrow keys move the divider in 16px steps, animated over `motion-normal` (200ms) with `ease-standard`.
- Reduced motion: keyboard resize applies instantly with no animation; pointer dragging is unchanged because it is direct manipulation.
- Collapse and expand: revealing a collapsed panel animates the panel size over `motion-normal` (200ms) with `ease-standard`.
- Divider hover and focus feedback uses `motion-fast` (120ms) for color and ring changes only; hover never animates layout.

## Component a11y documentation

The divider is a focusable separator with value semantics. Keyboard resizing has full parity with pointer dragging.

- The divider uses `role="separator"` with `aria-orientation` matching direction: `"vertical"` for a horizontal split, `"horizontal"` for a vertical split.
- The divider is focusable with `tabindex="0"` and exposes `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` for the first panel size.
- Arrow keys resize in 16px steps; Left and Up shrink the first panel, Right and Down grow it, adjusted for orientation. Home and End snap to min and max.
- A visible focus ring — 2px `primary-500` with a 2px offset — appears on the divider; focus styling is never removed.
- The divider has an accessible name, for example `aria-label="Resize panels"`, that describes its purpose.
- When a panel collapses, focus moves to the divider so keyboard focus is never lost inside the widget.
- Pointer dragging must also work with touch; keyboard resizing is not optional parity but a required alternative.
- Bounds and collapsed state are exposed through separator values and the panels' own semantics; the divider color alone never signals state.
