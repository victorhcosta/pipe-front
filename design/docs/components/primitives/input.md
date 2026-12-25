# Input component

A native `<input>` for single-line text entry. It covers the native types `text`, `email`, `password`, `number`, `search`, `tel`, `url`, `date`, `datetime-local`, `time`, `week`, and `month`. Controls with a different element, keyboard contract, or popup behavior are separate primitives. The Pencil documentation frame is `Input component` in `pencil/components.lib.pen`.

## Default component

The default field is 40px tall with `radius-md`, 12px horizontal padding, 16px Urbanist text, and a 1px `theme-border` on a `theme-surface` fill. The placeholder uses `neutral-500`; filled values use `theme-text-primary`. A leading icon, a trailing icon, a number stepper, and a loading spinner are hidden by default and enabled per type.

## Component variants

Variants are grouped into type, appearance, and size. State is produced by the platform.

### Type

Type selects the native input type and its built-in affordances. Leading icons shown are decorative examples.

- **text** — plain entry, no icon.
- **email** — `mail` icon; native email validation.
- **password** — `lock` icon plus an `eye` visibility toggle.
- **number** — increment and decrement stepper, `inputMode="decimal"`.
- **search** — `search` icon; native search semantics.
- **tel** — `phone` icon; `inputMode="tel"`.
- **url** — `link` icon; native URL validation.
- **date** — `calendar` icon; native date picker.
- **datetime-local** — `calendar-clock` icon; date with time.
- **time** — `clock` icon; native time picker.
- **week** — `calendar-range` icon; ISO week picker.
- **month** — `calendar-days` icon; month picker.

### Appearance

- **full-border** (default) — 1px `theme-border` on all sides, transparent-to-`theme-surface` fill.
- **underline** — transparent fill, no side or top border, and a bottom border only. It has no placeholder and relies on the visible label. Focus animates the bottom border to a 2px `theme-focus` line. Minimum hit area still matches the full-border field height.

### Size

Sizes set field height, horizontal padding, and value text size. Only the default type and full-border appearance are shown per size.

- **xs** — 28px tall, `0 8px` padding, 12px value.
- **sm** — 36px tall, `0 10px` padding, 14px value.
- **default** — 40px tall, `0 12px` padding, 16px value.
- **lg** — 48px tall, `0 16px` padding, 18px value.
- **full** — default metrics stretched to the container width.

### State

- **default** — `theme-border`, `neutral-500` placeholder.
- **hover** — border becomes `neutral-400`.
- **focus** — 2px `theme-focus` ring (`primary-500`) with visible offset; never removed.
- **filled** — value in `theme-text-primary`.
- **invalid** — `danger-500` border plus the `error` message shown below the field with a `circle-alert` icon and `aria-invalid="true"` (for example `"Name's required"` or `"Invalid e-mail"`).
- **valid** — `success-500` border plus a helper message. Supplemental, not the only signal.
- **disabled** — muted `theme-surface-muted` fill with `neutral-500` text; not focusable.
- **readonly** — muted surface with `theme-text-secondary` text; still focusable and copyable.
- **loading** — inline spinner with `aria-busy="true"` and a status label.

## Component properties documentation

Input maps to the native `<input>` element. Preserve native `type`, `name`, `autocomplete`, and `inputMode`. File and image are documented as separate components.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | text \| email \| password \| number \| search \| tel \| url \| date \| datetime-local \| time \| week \| month | text | Native input type. Selects built-in affordances and validation. |
| `appearance` | full-border \| underline | full-border | Border treatment. Underline has no placeholder and uses the visible label. |
| `size` | xs \| sm \| default \| lg \| full | default | Field height, horizontal padding, and value text size. `full` stretches to the container. |
| `value` | string | - | Controlled value. Native input value semantics. |
| `defaultValue` | string | - | Uncontrolled initial value. |
| `placeholder` | string | - | Hint text. Not allowed with underline; never a substitute for a label. |
| `label` | string | - | Visible label associated with the field. |
| `description` | string | - | Helper text linked with `aria-describedby`. |
| `error` | string | - | Error message shown below the input (for example `"Name's required"`). Sets `aria-invalid`, links the message with `aria-describedby`, and renders a `circle-alert` icon. |
| `name` | string | - | Form field name. |
| `autocomplete` | on \| off \| \<autofill token\> (email, name, current-password, new-password, ...) | - | Native autocomplete. Preserve for password managers. |
| `inputMode` | none \| text \| tel \| url \| email \| numeric \| decimal \| search | - | Virtual keyboard hint, preserved from the native type. |
| `leadingIcon` | icon name | none | Decorative icon before the value. |
| `trailingIcon` | icon name | none | Decorative icon after the value. |
| `showPasswordToggle` | boolean | false | Password visibility toggle. A separate labeled button. |
| `showStepper` | boolean | false | Number increment and decrement controls. |
| `loading` | boolean | false | Inline spinner with `aria-busy`. |
| `disabled` | boolean | false | Native disabled. |
| `readonly` | boolean | false | Native readonly. |
| `required` | boolean | false | Native required. |
| `onChange` | function | - | Value change handler. |

## Component motion documentation

Input motion is fast and confined to the border and status affordances. Focus never moves layout.

- Border color reaches hover or focus over `motion-fast` (120ms) with `ease-standard`.
- The underline focus transition animates the bottom border width and color over `motion-normal` (200ms).
- Validation feedback fades in over `motion-normal`; the error message must not shift the field position abruptly.
- The loading spinner rotates continuously and must not resize the field.
- Reduced motion: replace transitions with an immediate color change and keep the focus indicator visible.

## Component a11y documentation

Input is a native control; labels, descriptions, and errors must be programmatically associated.

- Use the native `<input>` element and keep its native `type` so platform validation and keyboards apply.
- Every field needs an accessible name; placeholder text is never a label.
- Associate label, description, and error with `id`, `aria-describedby`, and `aria-invalid`.
- Invalid fields must expose an error message and `aria-invalid="true"`; valid is a supplement, not a substitute.
- Password visibility is a separate button with an accessible name that reflects the current state.
- Number steppers and date affordances are keyboard operable and expose their values to assistive technology.
- Never communicate required, invalid, or valid through color alone; pair it with text or an icon.
- Respect reduced motion and preserve native `autocomplete` tokens for password managers.
- Keep a visible focus ring of 2px `theme-focus`; do not remove the outline.

## Independent controls

These are not Input types. Each has a different native element, keyboard contract, or popup behavior and is documented as its own component.

- **file** — own component or Input variant. Native file input with a picker and a file list.
- **image** — own component or Input variant. File input restricted to image `accept` types with preview.
- **textarea** — multiline entry with auto-resize; different element and keyboard contract.
- **select** — listbox popup semantics and option navigation.
- **checkbox** — boolean checked and indeterminate states.
- **radio** — group semantics with roving focus.
- **switch** — instant toggling boolean with `role="switch"`.
- **slider** — range value with drag and arrow-key interaction.
- **toggle** — pressed-state button, a different ARIA and behavior contract.