# Label component

A caption for a form control. It associates with its control programmatically (so clicking the label focuses the field) and can mark required, optional, or carry an info hint. The Pencil documentation frame is `Label component` in `pencil/components.lib.pen`.

## Default component

A 14px semibold `theme-text-primary` label. The required marker is a `danger-500` asterisk; the optional hint is a `neutral-500` note; the info variant adds a `neutral-400` icon. Extra parts are hidden when unused.

## Component variants

Variants are grouped into type, size, and usage. Each type row shows its default and disabled states.

### Type

- **default** — the text alone.
- **required** — the text plus a `danger-500` asterisk.
- **optional** — the text plus a `neutral-500` "(optional)" note.
- **with-info** — the text plus a trailing info icon.

State columns:

- **default** — `theme-text-primary` text.
- **disabled** — muted `neutral-500` text with muted markers; mirrors a disabled control.

### Size

Sizes scale the label text and its markers together. Use default for form fields; sm for dense rows and lg for section headers.

- **sm** — 13px text.
- **default** — 14px text.
- **lg** — 16px text.

### Usage with fields

The label sits above its control and is associated with it, so clicking the label focuses the field. Required adds the asterisk; an error message is linked to the control. A helper description sits below the field.

## Component properties documentation

Label renders a native `<label>` and points at its control. The visible label is the control's accessible name; placeholder text is never a substitute.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `htmlFor` | string | - | `id` of the control this label describes. Clicking the label focuses the control. |
| `required` | boolean | false | Shows the danger asterisk and marks the control required. |
| `optional` | boolean | false | Shows the "(optional)" hint. |
| `withInfo` | boolean | false | Shows a trailing info icon. Pair it with an accessible description. |
| `size` | sm \| default \| lg | default | Label text and marker scale. |
| `children` | string | - | Visible label text; also the control's accessible name. |
| `disabled` | boolean | false | Muted label when the associated control is disabled. |
| `as` | label \| span | label | Native element. Use `span` with `aria-labelledby` for non-input controls. |

## Component motion documentation

Label has no motion of its own. It only tracks the state of the control it describes.

- When it mirrors a control state, the label color changes over `motion-fast` (120ms) with `ease-standard`.
- Adding or removing a required or optional marker must not shift the field; keep the marker inline.
- The info icon is static; any hover affordance uses `motion-fast`.
- Reduced motion: color changes remain immediate; there is nothing to animate.

## Component a11y documentation

Label supplies the accessible name for its control and must be programmatically associated.

- Render a native `<label>` and set `htmlFor` to the control's `id`; clicking the label focuses the control.
- The visible label is the control's accessible name; never use placeholder text as the label.
- Required is conveyed to assistive technology by the control's `required` attribute; mark the asterisk `aria-hidden` and, when the control is not native, add a visually hidden "required".
- The "(optional)" hint is part of the visible text and is read as written.
- The info icon needs an accessible name or description (`aria-label` or `aria-describedby`); it must not rely on color alone.
- Do not make the label interactive for actions; use a real button for help or tooltips.
- When the control is disabled, mirror the state with matching muted color and keep the text readable.
- Keep the label text concise and unique within the form so screen-reader users can distinguish fields.