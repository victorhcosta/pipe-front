# Switch component

An instant on/off control for settings that apply immediately, with no submit step. Uses `role="switch"`. Supports inline label, description, and card presentations, plus the common settings-list pattern. Checkbox, Radio, and Toggle are separate primitives. The Pencil documentation frame is `Switch component` in `pencil/components.lib.pen`.

## Default component

A 36×20 track (`radius-full`) with a 16px white thumb sits next to a 14px label. Off is `neutral-300`; on is `primary-600` with the thumb at the end. The description is optional and uses `theme-text-secondary`. The card presentation wraps the label and description in a `theme-surface` card with a `theme-border` and `radius-md`.

## Component variants

Variants are grouped into type, size, and list. Each type row shows its full state set across columns; state is produced by the platform. The switch applies immediately.

### Type

Each type row shows every state across its columns.

- **default** — track with an inline label.
- **described** — label plus a description below it.
- **card** — label and description inside a bordered, clickable card.

State columns:

- **off** — `neutral-300` track with the thumb at the start.
- **on** — `primary-600` track with the thumb at the end.
- **focus** — 2px `theme-focus` ring around the track; never removed.
- **invalid** — `danger-500` ring plus the `error` message shown below with a `circle-alert` icon (for example `"Required to continue"`); sets `aria-invalid` and links the message.
- **disabled-off** — muted `neutral-200` track with a `neutral-50` thumb and `neutral-500` label; not interactive.
- **disabled-on** — muted `primary-300` track with a light thumb and `neutral-500` label; not interactive.

### Size

Sizes set the track, thumb, and label text together. The touch target stays at least 24px via padding.

- **sm** — 32×18 track, 14px thumb, 13px label.
- **default** — 36×20 track, 16px thumb, 14px label.
- **lg** — 44×24 track, 20px thumb, 16px label.

### List

The common settings pattern: label and description on the left, the switch on the right, separated by dividers.

## Component properties documentation

Switch maps to a native checkbox with `role="switch"`, or a button with `role="switch"`. It applies immediately with no submit step, unlike Checkbox.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `checked` | boolean | false | Controlled on/off state. |
| `defaultChecked` | boolean | false | Uncontrolled initial state. |
| `size` | sm \| default \| lg | default | Track, thumb, and label size. |
| `variant` | default \| described \| card | default | Presentation: inline label, label + description, or a bordered card. |
| `label` | string | - | Visible label; also the accessible name. |
| `description` | string | - | Helper text linked with `aria-describedby`. |
| `error` | string | - | Error message shown below. Sets `aria-invalid` and links the message. |
| `name` | string | - | Form field name. |
| `value` | string | on | Value submitted when on. |
| `required` | boolean | false | Native required. |
| `disabled` | boolean | false | Native disabled. |
| `onCheckedChange` | function | - | Called with the next on/off state and the change event. |

## Component motion documentation

Switch motion is a single continuous slide of the thumb plus a color change. It confirms the state without delaying it.

- The thumb slides between ends and the track fill changes over `motion-normal` (200ms) with `ease-standard`.
- The focus ring fades in over `motion-fast` (120ms).
- The label and description never move; only the track animates.
- Invalid border color changes over `motion-fast`.
- Do not animate the switch on first render or on data load.
- Reduced motion: the thumb jumps to the new position and the fill changes immediately, with no slide.

## Component a11y documentation

Switch is an instant boolean control; it must expose `role="switch"` and never be confused with Checkbox.

- Prefer a native checkbox with `role="switch"`; a custom control must be a button with `role="switch"` and `aria-checked`.
- The visible label is the accessible name; connect an external label with `aria-labelledby`.
- Keyboard: Space or Enter toggles the focused switch; the control is in the normal tab order.
- The change applies immediately; announce the new state and do not require a submit step.
- Never communicate the state through color alone; the thumb position and `aria-checked` carry it.
- For a setting with side effects, provide a short confirmation or an undo rather than a modal.
- Disabled uses the native disabled attribute or `aria-disabled` and reduces contrast; keep the label readable.
- Keep a touch target of at least 24x24 and include the label in the hit area; the card variant is fully clickable.
- Use Switch for immediate settings and Checkbox for choices collected on submit; do not mix the two.