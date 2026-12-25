# Radio component

A native radio for choosing exactly one option from a group. Radios that share a `name` form one group. Supports vertical and horizontal groups, with inline label, description, and card presentations. Checkbox, Switch, and Toggle are separate primitives. The Pencil documentation frame is `Radio component` in `pencil/components.lib.pen`.

## Default component

A 20px circle with a 1px `theme-border` sits next to a 14px label. Checked uses a `primary-600` ring (2px) with a `primary-600` inner dot. The description is optional and uses `theme-text-secondary`. The card presentation wraps the label and description in a `theme-surface` card with a `theme-border` and `radius-md`.

## Component variants

Variants are grouped into type, size, and group. Each type row shows its full state set across columns; state is produced by the platform. Radios always live in a group.

### Type

Each type row shows every state across its columns.

- **default** — circle with an inline label.
- **described** — label plus a description below it.
- **card** — label and description inside a bordered, clickable card.

State columns:

- **unchecked** — `theme-surface` fill with a `theme-border`.
- **checked** — `primary-600` ring (2px) with a `primary-600` inner dot.
- **focus** — 2px `theme-focus` ring; never removed.
- **invalid** — `danger-500` ring plus the group error message shown below with a `circle-alert` icon (for example `"Select one option"`); the group sets `aria-invalid` and links the message.
- **disabled** — muted `theme-surface-muted` fill with `neutral-500` label text; not interactive.
- **disabled-checked** — muted circle with a `neutral-400` dot and `neutral-500` label; not interactive.

### Size

Sizes set the circle, the inner dot, and the label text together. The touch target stays at least 24px via padding.

- **sm** — 16px circle, 8px dot, 13px label.
- **default** — 20px circle, 10px dot, 14px label.
- **lg** — 24px circle, 12px dot, 16px label.

### Group

Radios sharing a `name` form one group: exactly one option is selected. Groups can be **vertical** (default) or **horizontal**; a legend names the group. Only the selected radio (or the first when none is selected) is in the tab order; arrow keys move and select within the group.

## Component properties documentation

Radio maps to the native `<input type="radio">` element. Radios sharing a `name` form one group; wrap the group in a `fieldset` with a `legend`. Exactly one option is selected.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | string | - | Value submitted when this option is selected. Required for a group. |
| `checked` | boolean | false | Controlled selected state. |
| `defaultChecked` | boolean | false | Uncontrolled initial selected state. |
| `name` | string | - | Group name. Radios sharing a name are one group. |
| `size` | sm \| default \| lg | default | Circle, inner dot, and label size. |
| `variant` | default \| described \| card | default | Presentation: inline label, label + description, or a bordered card. |
| `orientation` | vertical \| horizontal | vertical | Layout of the radio group. |
| `label` | string | - | Visible option label; also the accessible name. |
| `description` | string | - | Helper text linked with `aria-describedby`. |
| `error` | string | - | Group-level error message. Sets `aria-invalid` and links the message. |
| `required` | boolean | false | At least one option must be selected; expose `aria-required` on the group. |
| `disabled` | boolean | false | Native disabled for the option. |
| `onValueChange` | function | - | Called with the selected value when the choice changes. |

## Component motion documentation

Radio motion is fast feedback on the circle and dot. It never moves layout.

- The inner dot scales and fades in over `motion-fast` (120ms) with `ease-standard`.
- The ring color changes over `motion-fast`.
- The focus ring fades in over `motion-fast`; the label never shifts.
- Arrow-key selection moves immediately; do not animate a highlight sliding between options.
- Reduced motion: the state changes immediately with an opacity change and no scale or movement.

## Component a11y documentation

Radio is a native control grouped by name; the group needs a name and roving keyboard behavior.

- Use native `<input type="radio">` inputs sharing one `name`; wrap the group in a `fieldset` with a `legend`.
- Only one radio in a group is tabbable (the selected one, or the first when none is selected); Arrow keys move and select within the group; Space selects the focused option.
- The group needs an accessible name from the `fieldset`/`legend`, or `role="radiogroup"` with `aria-labelledby`.
- Expose required on the group with `aria-required`; the requirement applies to the group, not one option.
- Show a group-level error with `aria-describedby` and `aria-invalid` on the group; link any description the same way.
- Never communicate the selection through color alone; the inner dot conveys the state.
- Disabled uses the native disabled attribute and reduces contrast; keep the label readable.
- Keep a touch target of at least 24x24 and include the label in the hit area; the card variant is fully clickable.
- When the selection changes, announce the new value in context; do not move focus away from the group.