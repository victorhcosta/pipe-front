# Combobox component

A text input that filters a list of options in a popup listbox. It combines the affordance of a select with inline search and follows the WAI-ARIA combobox pattern. The Pencil documentation frame is `Combobox component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A select-like field on `theme-surface` with `radius-md`, a 1px `theme-border` outline, a leading search icon, the current value, a clear control, and a chevron. The open state shows the listbox under the field: the query filters the options in place, the selected option carries a check, and the option count is announced politely.

## Component variants

State, size, and content are independent axes.

### State

- **closed** (default) — the field shows the selected value; the chevron hints at the popup.
- **open** — the listbox is anchored under the field and the matching option is active.
- **no matches** — the query filters everything out; the empty message suggests the next step.
- **loading** — options are being fetched; the listbox shows Skeleton rows and stale input is ignored.

### Size

- **md** (default) — a 40px field with 13px text; pairs with form fields.
- **sm** — a 32px field with 12px text; for toolbars and dense filters.

### Content

- **with check** — the selected option shows a leading check mark.
- **with section label** — options are grouped under a label such as Stage.
- **disabled** — the field is read-only and the popup does not open.
- **clearable** — a clear control appears once a value is set.

## Component properties documentation

Combobox is an input plus a `role="listbox"` popup. Selection, filtering, and loading are controlled through the documented properties.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | string \| null | null | Currently selected option key. |
| `options` | Option[] | required | Option keys, labels, optional section, and optional disabled flag. |
| `placeholder` | string | `Search or select` | Field hint shown before a value is chosen. |
| `size` | md \| sm | md | Field height and text size. |
| `clearable` | boolean | true | Shows a clear control after a value is set. |
| `loading` | boolean | false | Swaps the listbox contents for Skeleton rows. |
| `emptyText` | string | `No matches` | Message shown when the query filters out every option. |
| `disabled` | boolean | false | The field is read-only and the popup does not open. |
| `onChange` | handler | - | Fires with the selected option key. |

## Component motion documentation

The popup is the only thing that moves; filtering itself is instant.

- Open: the listbox fades in and shifts 4px up over `motion-fast` (120ms) with `ease-standard`; the field does not move.
- Close: the listbox fades out over `motion-fast` (120ms).
- Option highlight: the active option background transitions over `motion-fast` (120ms); the check mark appears instantly.
- Filtering: results swap instantly as the query changes; there is no per-row animation.
- Reduced motion: with `prefers-reduced-motion` the listbox appears and disappears instantly and highlight changes are instant.

## Component a11y documentation

A combobox keeps focus in the input and moves a virtual cursor through the options.

- The field is a real input with `role="combobox"`, `aria-expanded`, `aria-controls` pointing at the listbox, and `aria-autocomplete="list"`.
- The listbox uses `role="listbox"` and options use `role="option"` with `aria-selected`; the active option is referenced with `aria-activedescendant`, so focus never leaves the input.
- Arrow Down and Arrow Up move the active option and open the closed field; Home and End jump to the first and last options; Enter selects; Escape closes and restores the previous value; Tab selects the active option and moves on.
- The option count is announced politely through a visually hidden live region, such as "4 results".
- The clear control is a button with an accessible name such as "Clear selection"; the chevron is decorative.
- The placeholder is a hint, not a label: the field keeps a real label or `aria-label`.
- Disabled and loading states are exposed on the input; loading keeps the current value visible.
- Focus uses the 2px `primary-500` ring on the field, and the active option is readable without relying on colour alone.
