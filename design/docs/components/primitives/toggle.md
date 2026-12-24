# Toggle component

A pressed-state button that stays on or off, plus segmented toggle groups for choosing between a few options. Uses `aria-pressed`, unlike Switch (which is `role="switch"` and applies settings immediately). The Pencil documentation frame is `Toggle component` in `pencil/components.lib.pen`.

## Default component

A 40px button with `radius-md`, 14px semibold text, and a 1px `theme-border`. Off is a `theme-surface` fill; pressed (on) is a `primary-50` fill with a `primary-600` border and `primary-700` text. The icon slot is hidden when unused.

## Component variants

Variants are grouped into type, appearance, size, and group. Each type row shows its full state set across columns; state is produced by the platform.

### Type

- **default** — label, optionally with a leading icon.
- **icon** — icon-only; requires an `aria-label`.

State columns:

- **off** — `theme-surface` fill with a `theme-border`.
- **on** — `primary-50` fill, `primary-600` border, `primary-700` text.
- **focus** — 2px `theme-focus` ring; never removed.
- **disabled** — muted surface with `neutral-400` text; not interactive.
- **disabled-on** — muted `neutral-100` fill with `neutral-400` text; not interactive.

### Appearance

- **outline** (default) — off is `theme-surface` + border; on is tinted with `primary-50` + `primary-600` border.
- **solid** — off is `theme-surface-muted`; on is `primary-600` with white text.
- **ghost** — off is transparent; on is `theme-surface-muted` with `primary-700` text.

### Size

Sizes set the control height, padding, label, and icon together. The touch target stays at least 24px.

- **sm** — 32px tall, `6px 12px` padding, 13px label, 14px icon.
- **default** — 40px tall, `10px 16px` padding, 14px label, 16px icon.
- **lg** — 48px tall, `12px 20px` padding, 16px label, 18px icon.

### Group

A segmented group: 4px padding on a `theme-surface-muted` container; the pressed segment sits on a `theme-surface` with a soft shadow.

- **single-select** — one pressed option (for example Day / Week / Month).
- **multiple** — several pressed options (for example Remote / Hybrid / On-site).

## Component properties documentation

Toggle renders a native `<button>` with `aria-pressed`, or a group of them. Use it for actions that stay on (filters, formatting), not for settings that take effect immediately.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | default \| icon | default | Label form, or icon-only. |
| `appearance` | outline \| solid \| ghost | outline | Off and pressed treatment. |
| `size` | sm \| default \| lg | default | Height, padding, label, and icon. |
| `pressed` | boolean | false | Controlled pressed state. Maps to `aria-pressed`. |
| `defaultPressed` | boolean | false | Uncontrolled initial pressed state. |
| `icon` | icon name | none | Leading icon; decorative next to a label. |
| `label` | string | - | Visible text; also the accessible name. Required when icon-only. |
| `value` | string | - | Value submitted or reported by this toggle. |
| `disabled` | boolean | false | Native disabled. |
| `onPressedChange` | function | - | Called with the next pressed state. |
| `selectionMode` | single \| multiple | multiple | Group behavior: one pressed option, or several. |
| `groupValue` | string \| string[] | - | Value of the pressed option(s) in a group. |

## Component motion documentation

Toggle motion confirms the pressed state without drawing attention.

- The pressed fill and border change over `motion-fast` (120ms) with `ease-standard`.
- Adding or removing an icon on press must not shift the label; reserve the icon slot.
- The focus ring fades in over `motion-fast`.
- In a group, the highlight moves between segments over `motion-fast`; do not animate a sliding indicator across the whole group.
- Reduced motion: the state changes immediately with an opacity change and no movement.

## Component a11y documentation

Toggle is a pressed button, not a switch; the two have different ARIA and meaning.

- Render a native `<button>` and set `aria-pressed` to reflect the on/off state; never use `role="switch"`.
- An icon-only toggle needs an `aria-label`; a labelled toggle uses the visible text.
- Keyboard: Space or Enter toggles the focused button; a group is reached with Tab.
- For an exclusive (single-select) group, use `radiogroup` and radio semantics or a `tablist` when it changes a view; for multiple, keep `aria-pressed` on each button and wrap them in a group with an accessible name.
- Group container uses `role="group"` with an accessible name (or `radiogroup`/`tablist` as above).
- Never communicate the pressed state through color alone; the fill plus `aria-pressed` carry it.
- Do not use Toggle for settings that apply immediately; use Switch so the semantics match.
- Disabled uses the native disabled attribute and removes the control from the tab order.