# Select component

A listbox control for choosing one or more options from a menu. It covers single and multiple selection, optional search, grouped options, and full keyboard navigation. Checkbox, Radio, Switch, Slider, and Toggle are separate primitives. The Pencil documentation frame is `Select component` in `pencil/components.lib.pen`.

## Default component

The default trigger is 40px tall with `radius-md`, 12px padding, 16px Urbanist text, and a 1px `theme-border` on a `theme-surface` fill. The placeholder uses `neutral-500`; a filled value uses `theme-text-primary`; the chevron uses `theme-text-secondary`. The popup opens directly below the trigger, inset by the trigger radius. A multiple value renders as removable chips.

## Component variants

Variants are grouped into type, appearance, size, menu, and state. State is produced by the platform.

### Type

- **single** — one value; the chevron indicates a popup.
- **multiple** — many values, each a removable chip; the menu shows a checkbox per option.

### Appearance

- **full-border** (default) — 1px `theme-border` on all sides.
- **underline** — bottom border only, relying on the visible label; focus animates the bottom border to a 2px `theme-focus` line.

### Size

Sizes set trigger height, padding, and value text size. Only the default type is shown per size.

- **sm** — 36px tall, `0 10px` padding, 14px value.
- **default** — 40px tall, `0 12px` padding, 16px value.
- **lg** — 48px tall, `0 16px` padding, 18px value.
- **full** — default metrics stretched to the container width.

### State

- **default** — `theme-border`, `neutral-500` placeholder.
- **hover** — border becomes `neutral-400`.
- **focus** — 2px `theme-focus` ring; never removed.
- **open** — focus ring plus the menu below and the chevron rotated up.
- **filled** — value in `theme-text-primary`.
- **disabled** — muted `theme-surface-muted` fill with `neutral-500` text; not focusable.
- **invalid** — `danger-500` border plus the `error` message below the trigger with a `circle-alert` icon and `aria-invalid="true"`.
- **valid** — `success-500` border plus a helper message. Supplemental, not the only signal.
- **loading** — inline spinner with `aria-busy="true"` while options load.

### Menu (popup)

The popup opens below the trigger. Options are 36px tall; the selected option is tinted; groups use a label and a divider; search adds a field at the top; multiple adds a checkbox per option.

- **single** — a flat list with the selected option tinted and a trailing check.
- **grouped** — labeled groups separated by a divider.
- **searchable** — a search field filters options and announces results politely.
- **multiple** — a checkbox per option; two options selected in the example.

## Component properties documentation

Select maps to a native `<select>` when search and multiple are off, otherwise to a custom combobox + listbox. Preserve `name`, `value`, `required`, and form semantics.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | sm \| default \| lg \| full | default | Trigger height, padding, and value text size. |
| `appearance` | full-border \| underline | full-border | Border treatment of the trigger. |
| `multiple` | boolean | false | Allows selecting many options; values render as removable chips. |
| `searchable` | boolean | false | Adds a search field at the top of the menu and filters options. |
| `options` | array | [] | List of `{ value, label, disabled }`. Grouped via `groups`. |
| `groups` | array | - | Optional option groups with a label and divider. |
| `value` | string \| string[] | - | Controlled value. Array when `multiple`. |
| `defaultValue` | string \| string[] | - | Uncontrolled initial value. |
| `placeholder` | string | Select an option | Trigger placeholder before a value is chosen. |
| `searchPlaceholder` | string | Search | Placeholder for the search field when `searchable`. |
| `emptyMessage` | string | No options | Shown when a search returns no matches. |
| `clearable` | boolean | false | Shows a clear control that resets the value. |
| `label` | string | - | Visible label associated with the field. |
| `description` | string | - | Helper text linked with `aria-describedby`. |
| `error` | string | - | Error message shown below the input. Sets `aria-invalid`, links the message with `aria-describedby`, and renders a `circle-alert` icon. |
| `name` | string | - | Form field name. |
| `required` | boolean | false | Native required. |
| `disabled` | boolean | false | Native disabled. |
| `loading` | boolean | false | Inline spinner with `aria-busy` while options load. |
| `onChange` | function | - | Value change handler. |
| `onOpenChange` | function | - | Called when the menu opens or closes. |

## Component motion documentation

Motion clarifies the popup relationship and option feedback. It never gates selection.

- The menu opens over `motion-normal` (200ms) with a short downward slide and fade; it closes over `motion-fast` (120ms).
- The chevron rotates 180 degrees over `motion-fast` when the menu opens or closes.
- Option hover and the active-option highlight change background over `motion-fast` with `ease-standard`.
- The selected check fades in over `motion-fast`; selection does not move layout.
- The loading spinner rotates continuously and keeps the trigger size steady.
- Reduced motion: the menu appears and disappears immediately with an opacity change and no slide or chevron rotation.

## Component a11y documentation

Select is a combobox over a listbox; keyboard and screen-reader behavior must match the WAI-ARIA combobox pattern.

- Prefer the native `<select>` when there is no search and no multiple; use the combobox pattern only when needed.
- The trigger is `role="combobox"` with `aria-haspopup="listbox"` and `aria-expanded` reflecting the open state.
- The popup is `role="listbox"`; each option is `role="option"` with `aria-selected`; groups use `role="group"` with a label.
- `aria-activedescendant` points to the active option while focus stays on the trigger.
- Keyboard: Enter, Space, or ArrowDown opens; Up/Down move the active option; Home/End jump; typeahead selects; Enter commits; Escape closes and returns focus; Tab closes.
- Every trigger needs an accessible name; placeholder text is never a label.
- Associate label, description, and error with `id`, `aria-describedby`, and `aria-invalid`.
- Each removable chip in the multiple mode is a button with an accessible name such as "Remove Product design".
- Announce filtered and empty results politely (`aria-live="polite"`) and never communicate the selected state by color alone.
- Return focus to the trigger after a selection or when the menu closes.