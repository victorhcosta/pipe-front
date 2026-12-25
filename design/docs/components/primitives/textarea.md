# Textarea component

A native `<textarea>` for multi-line text entry. Used for longer reflective content such as career reflection notes, plan updates, and feedback text. Boolean, range, listbox, and file controls are separate primitives. The Pencil documentation frame is `Textarea component` in `pencil/components.lib.pen`.

## Default component

The default field is a 3-row field with `radius-md`, 12px padding, 16px Urbanist text, and a 1px `theme-border` on a `theme-surface` fill. The placeholder uses `neutral-500`; filled content uses `theme-text-primary`. Text wraps naturally and grows the field when `autoResize` is enabled.

## Component variants

Variants are grouped into type, size, and state. State is produced by the platform.

### Type (resize mode)

Resize maps to the native CSS `resize` property. Do not draw the handle and do not use an icon font: the browser renders the handle in the bottom-right corner and applies the matching cursor. The handle looks the same for every mode — a small diagonal grip, exactly like the native element; only the cursor and behavior differ.

- **none** — `resize: none;` — fixed size, no handle.
- **vertical** (default) — `resize: vertical; cursor: ns-resize;` — height grows downward only; keeps the column width stable.
- **horizontal** — `resize: horizontal; cursor: ew-resize;` — width stretches the text lines wider.
- **both** — `resize: both; cursor: nwse-resize;` — freeform resize in both directions.

Implementation: `resize: none | vertical | horizontal | both` on the `<textarea>`; the handle is browser-drawn, so no `background-image`, SVG, or icon font is required. When `autoResize` is enabled, keep `resize: none` so the two mechanisms do not fight.

### Size

Sizes set minimum height, padding, and value text size. Type and state are independent of size.

- **sm** — 2 rows, `10px 10px` padding, 14px value.
- **default** — 3 rows, `12px 12px` padding, 16px value.
- **lg** — 5 rows, `12px 16px` padding, 18px value.
- **full** — default metrics stretched to the container width.

### State

- **default** — `theme-border`, `neutral-500` placeholder.
- **hover** — border becomes `neutral-400`.
- **focus** — 2px `theme-focus` ring with visible offset; never removed.
- **filled** — content in `theme-text-primary`.
- **invalid** — `danger-500` border plus the `error` message shown below the field with a `circle-alert` icon and `aria-invalid="true"` (for example `"Reflection is too short"`).
- **valid** — `success-500` border plus a helper message. Supplemental, not the only signal.
- **disabled** — muted `theme-surface-muted` fill with `neutral-500` text; not focusable.
- **readonly** — muted surface with `theme-text-secondary` text; content is readable but not editable.
- **loading** — inline saving indicator with `aria-busy="true"` and a short status label.

## Component properties documentation

Textarea maps to the native `<textarea>` element. It preserves native `rows`, `maxLength`, and `resize` semantics; content resizes vertically by default.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `rows` | number | 3 | Native `rows`. Maps to the visible height before any auto-resize. |
| `resize` | none \| vertical \| horizontal \| both | vertical | Native CSS resize. The handle is drawn by the browser; cursor is `ns-resize` (vertical), `ew-resize` (horizontal), or `nwse-resize` (both). No icon font is used. |
| `autoResize` | boolean | false | Auto-grow as the text wraps. `resize` may be disabled while this runs. |
| `maxLength` | number | - | Native `maxLength`. A character counter can be enabled alongside it. |
| `size` | sm \| default \| lg \| full | default | Field minimum height, padding, and value text size. `full` stretches to the container. |
| `value` | string | - | Controlled value. Native textarea value semantics. |
| `defaultValue` | string | - | Uncontrolled initial value. |
| `placeholder` | string | - | Multi-line hint text. Not a substitute for a label. |
| `label` | string | - | Visible label associated with the field. |
| `description` | string | - | Helper text linked with `aria-describedby`. |
| `error` | string | - | Error message shown below the input (for example `"Reflection is too short"`). Sets `aria-invalid`, links the message with `aria-describedby`, and renders a `circle-alert` icon. |
| `name` | string | - | Form field name. |
| `disabled` | boolean | false | Native disabled. |
| `readonly` | boolean | false | Native readonly. |
| `required` | boolean | false | Native required. |
| `onChange` | function | - | Value change handler. |

## Component motion documentation

Textarea motion is confined to border, resize affordances, and status feedback. Focus never moves layout.

- Border color reaches hover or focus over `motion-fast` (120ms) with `ease-standard`.
- The resize handle is browser-drawn; the cursor changes with the mode (`ns-resize`, `ew-resize`, `nwse-resize`) and must not animate.
- Validation feedback fades in over `motion-normal` (200ms); the error message must not shift the field position abruptly.
- Content height grows over `motion-normal` when `autoResize` is enabled; keep the field position stable relative to the rest of the form.
- The loading spinner rotates continuously and keeps the field size steady.
- Reduced motion: transitions collapse to an immediate color change with no movement or scale.

## Component a11y documentation

Textarea is a native control; labels, descriptions, and errors must be programmatically associated.

- Use the native `<textarea>` element; never reconstruct multi-line entry from a `div`.
- Every field needs an accessible name; placeholder text is never a label.
- Associate label, description, and error with `id`, `aria-describedby`, and `aria-invalid`.
- Invalid fields must expose an error message and `aria-invalid="true"`; valid is a supplement, not a substitute.
- Character counting must be announced politely (`aria-live="polite"`) and not trap the reading flow.
- The resize handle is browser-drawn and decorative; it does not need a separate accessible name.
- Never communicate required, invalid, or valid through color alone; pair it with text or an icon.
- Keep a visible focus ring of 2px `theme-focus`; do not remove the outline.
- Respect reduced motion and preserve native `maxLength` behavior for counter announcements.