# Checkbox component

A native checkbox for independent boolean choices. Supports checked, unchecked, and indeterminate states, with inline label, description, and card presentations. Radio, Switch, and Toggle are separate primitives. The Pencil documentation frame is `Checkbox component` in `pencil/components.lib.pen`.

## Default component

A 20px box with `radius-sm` and a 1px `theme-border` sits next to a 14px label. Checked and indeterminate fill the box with `primary-600` and show a white glyph (`check` / `minus`). The description is optional and uses `theme-text-secondary`. The card presentation wraps the label and description in a `theme-surface` card with a `theme-border` and `radius-md`.

## Component variants

Variants are grouped into type, size, and group. Each type row shows its full state set across columns; state is produced by the platform.

### Type

Each type row shows every state across its columns.

- **default** — box with an inline label.
- **described** — label plus a description below it.
- **card** — label and description inside a bordered, clickable card.

State columns:

- **unchecked** — `theme-surface` fill with a `theme-border`.
- **checked** — `primary-600` fill and border with a white check.
- **indeterminate** — `primary-600` fill and border with a white dash (visual mixed state).
- **focus** — 2px `theme-focus` ring; never removed.
- **invalid** — `danger-500` border plus the `error` message shown below with a `circle-alert` icon (for example `"Required"`); sets `aria-invalid` and links the message.
- **disabled** — muted `theme-surface-muted` fill with `neutral-500` label text; not interactive.

### Size

Sizes set the box and glyph size together with the label text size. The touch target stays at least 24px via padding.

- **sm** — 16px box, 12px glyph, 13px label.
- **default** — 20px box, 14px glyph, 14px label.
- **lg** — 24px box, 18px glyph, 16px label.

### Group

A parent checkbox reflects its children: checked when all are checked, indeterminate when some are, unchecked when none are. Children are indented under the parent.

## Component properties documentation

Checkbox maps to the native `<input type="checkbox">` element; the visible label is associated programmatically. A single checkbox is independent; related checkboxes form a group.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `checked` | boolean | false | Controlled checked state. |
| `defaultChecked` | boolean | false | Uncontrolled initial checked state. |
| `indeterminate` | boolean | false | Visual mixed state (some children selected). Set via the DOM property. |
| `size` | sm \| default \| lg | default | Box and glyph size with the matching label size. |
| `variant` | default \| described \| card | default | Presentation: inline label, label + description, or a bordered card. |
| `label` | string | - | Visible label; also the accessible name. |
| `description` | string | - | Helper text linked with `aria-describedby`. |
| `error` | string | - | Error message shown below. Sets `aria-invalid` and links the message. |
| `name` | string | - | Form field name. |
| `value` | string | on | Value submitted when checked. |
| `required` | boolean | false | Native required. At least one checkbox in a named group must be checked. |
| `disabled` | boolean | false | Native disabled. |
| `onCheckedChange` | function | - | Called with the next checked state and the change event. |

## Component motion documentation

Checkbox motion is fast feedback confined to the box and its glyph. It never moves layout.

- The check or dash glyph fades and scales in over `motion-fast` (120ms) with `ease-standard`.
- Box fill and border change color over `motion-fast`.
- The focus ring fades in over `motion-fast`; the label never shifts.
- Switching between checked and indeterminate does not reflow the label or the row.
- A group parent updates in the same frame as its children; do not stagger or block selection.
- Reduced motion: the state changes immediately with an opacity change and no scale or movement.

## Component a11y documentation

Checkbox is a native control; the label and any error must be associated programmatically.

- Use the native `<input type="checkbox">` with a real `<label>`; clicking the label toggles the box.
- The visible label is the accessible name; when an external label is used, connect it with `aria-labelledby`.
- `indeterminate` is visual only; expose the underlying meaning in text (for example "3 of 5 selected").
- Keyboard: Space toggles the focused checkbox; Tab moves between checkboxes; groups use the standard tab order, not roving focus.
- Invalid sets `aria-invalid="true"` and links the error message with `aria-describedby`.
- Never communicate the state through color alone; the glyph carries checked and indeterminate.
- Disabled uses the native disabled attribute and reduces contrast; keep the label readable.
- Keep a touch target of at least 24x24 and include the label in the hit area; the card variant is fully clickable.
- Programmatic group state (checked, indeterminate) must stay in sync with the children's actual values.