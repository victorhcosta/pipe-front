# Form component

A structured set of fields, labels, help, and actions that collects and validates user input before submission. It composes the primitive fields (Input, Textarea, Select, Checkbox, Radio, Switch) and owns layout, labelling, validation, and submission. The Pencil documentation frame is `Form component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

An "Edit career profile" form: a titled surface that groups labelled fields with required markers, help text, and Save / Cancel actions. Single column by default, with Input, Textarea, Select, Checkbox, and Switch controls. The container uses `theme-surface` with `radius-lg`, a 1px `theme-border-subtle`, and 24px padding. Section legends (`Career details`, `Preferences`) separate concerns, and the action row aligns to the end with a primary Save button and an outline Cancel button.

Help text is visible below each control, never hidden in a placeholder. The required marker (`*`) is visible text, and the default preview pairs the form with a supporting "Profile strength" aside.

## Component variants

Variants are grouped into layout, composition, and state. The axes are independent and are not combined.

### Layout

- **single column** (default) — fields stack; the action row aligns to the end.
- **two column** — paired short fields (first and last name) share one row; longer fields stay full width.
- **inline** — the label sits beside the control in one row.

### Composition

- **fields only** — labels, controls, and help text with no surrounding structure.
- **with sections** — `fieldset` with a `legend` groups related concerns, separated by a divider.
- **with error summary** — a danger banner above the fields lists what needs attention, linked to each invalid field.
- **with sticky action bar** — a `theme-surface-muted` action bar pinned below the fields.

### State

- **default** — enabled fields and actions.
- **validating** — an inline check with a non-blocking spinner and a "Checking availability…" hint.
- **error** — an invalid field with `aria-invalid`, a linked message, and a summary banner.
- **submitting / disabled** — controls dimmed to 60% and set to disabled while the primary action shows "Saving…".

## Component properties documentation

Form composes the primitive fields and owns layout, validation, labelling, and submission. Every property maps to a native attribute or ARIA relationship so the markup stays semantic.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `method` | get \| post | post | Native submission method; supports progressive enhancement without JS. |
| `noValidate` | boolean | false | Turns off native validation so the form can show its own messages. |
| `label` / `htmlFor` | string | required | Links each visible Label to its control; placeholders are never the only name. |
| `fieldset` / `legend` | boolean | false | Groups related controls so assistive tech announces the section name. |
| `required` | boolean | false | Adds `required` and `aria-required`, plus the visible text marker. |
| `error` | string | undefined | Message linked with `aria-describedby`; sets `aria-invalid` on the control. |
| `helpText` | string | undefined | Hint linked with `aria-describedby` and kept visible, not tooltip-only. |
| `layout` | single \| two \| inline | single | Field flow; inline places the label beside the control. |
| `composition` | fields \| fieldsets \| error-summary \| sticky-actions | fields | Optional surrounding structure around the field set. |
| `disabled` | boolean | false | Disables every control and action while submitting. |
| `actions` | Submit + Cancel | Submit + Cancel | Footer region for the primary and secondary buttons. |
| `onSubmit` | function | - | Runs with valid values; on failure moves focus to the summary or first invalid field. |

## Component motion documentation

Form motion is quiet and never required to understand state: short fades and color changes that keep the layout still while the user types.

- Focus: the field border and the 2px `primary-500` focus ring change over `motion-fast` (120ms) with `ease-standard`.
- Validation: inline help and error text fade in over `motion-normal` (200ms); the field keeps its size and neighbors do not shift.
- Error summary: the banner fades in over `motion-normal` (200ms) with `ease-standard`; focus moves to it immediately, with no animation.
- Submitting: the primary action swaps to a spinner at once and the fields dim to 60% over `motion-fast` (120ms).
- Layout: space is reserved for messages so the form height stays stable; nothing jumps while the user types.
- Reduced motion: with `prefers-reduced-motion` every state change is immediate or opacity-only, with no slide.
- Never animate essential text; loading uses a subtle spinner plus a non-visual status.

## Component a11y documentation

Form must be fully operable by keyboard and understandable by assistive technology, with every control named, grouped, and linked to its help and error text.

- Every control has a visible Label associated by `htmlFor`/`id`; the placeholder is never the only accessible name.
- Related controls are grouped in a `fieldset` with a `legend`, so the group name is announced before its fields.
- Required controls expose `required` and `aria-required`; the marker is visible text (`*`) plus a legend, never color alone.
- Invalid controls set `aria-invalid` and link their message with `aria-describedby` (or `aria-errormessage`).
- On submit failure the error summary receives focus and each item links to its field.
- Help text is linked with `aria-describedby` and stays visible; it is not hidden inside a tooltip.
- Tab order follows the visual order and focus is always visible with the `primary-500` ring; focus is never lost on state changes.
- Submit and Cancel are real buttons; while submitting the form sets `aria-busy` and disables controls without moving focus.
- Errors never rely on color alone: an icon and text always accompany the danger treatment.
- A successful submit is announced through a polite live region.
