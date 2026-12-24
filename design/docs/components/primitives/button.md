# Button component

A native `<button>` (or `<a>` when it navigates) that triggers an action. Primary (emerald) is the default action family, accent (violet) provides expressive contrast, and `danger` is reserved for destructive intent. The Pencil documentation frame is `Button component` in `pencil/components.lib.pen`.

## Default component

The default button is a filled primary action: Urbanist 600 at 14px, `radius-md`, `10px 16px` padding, a `primary-600` fill and border, and `theme-on-primary` text. It sits on the default surface with a 1px border so the shape survives high-contrast and reduced-color modes. The preview places it in a realistic form-footer cluster — primary "Save profile" beside an outline "Preview as recruiter" and a ghost "Skip for now" — which is the standard action order for profile editing.

## Component variants

Variants are grouped into **type** and **size**. Type and size are independent. Each type carries its full state set as columns: `default`, `hover`, `focus`, `active`, `disabled`, and `loading`. State is produced by the platform, not chosen by the author.

### Type

Each type row shows every state across its columns.

- **default** — `primary-600` fill and border; hover `primary-700`, active `primary-800`.
- **outline** — transparent surface with a `secondary-600` border and text; hover fills `secondary-50`, active `secondary-100`, hover text `secondary-700`.
- **secondary** — `secondary-600` fill and border; hover `secondary-700`, active `secondary-800`.
- **ghost** — transparent fill and border; hover fills `theme-surface-muted`, active fills `neutral-200`.
- **destructive** — `danger-600` fill and border; hover `danger-700`, active `danger-800`. Never the only signal for a destructive action.
- **link** — transparent fill and border with an underlined `primary-600` label; hover text becomes `primary-700`, active `primary-800`.

State columns:

- **default** — the resting type style.
- **hover** — brand fill advances one step darker over `motion-fast`.
- **focus** — a 2px `primary-500` ring with a 2px offset, always visible. The ring is `primary-500` for every type, including destructive; the button border keeps its own family (for example `danger-600`), so focus stays a single system-level affordance.
- **active** — fill advances a further step while pressed.
- **disabled** — `neutral-300` fill and border with `neutral-500` text; removed from the tab order. Outline, ghost, and link keep a transparent surface with muted `neutral-400` text.
- **loading** — a spinner replaces the leading icon and the label becomes the progressive form of the action (for example "Saving…", "Withdrawing…"); `aria-busy="true"`.

### Size

Sizes set control height, padding, label size, and radius. Type and state are independent of size, so only the default type is shown per size.

- **xs** — 28px tall, `4px 10px` padding, 12px label, `radius-sm`.
- **sm** — 36px tall, `6px 14px` padding, 13px label, `radius-md`.
- **default** — 10px/16px padding, 14px label, `radius-md`.
- **lg** — 48px tall, `12px 24px` padding, 16px label, `radius-md`.
- **full** — default metrics stretched to the container width.

## Component properties

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | default \| outline \| secondary \| ghost \| destructive \| link | default | Visual intent. Chooses the color family and border treatment. |
| `size` | xs \| sm \| default \| lg \| full | default | Control height, padding, label size, and radius. `full` stretches to the container width. |
| `type` | button \| submit \| reset | button | Native button type. Submit and reset participate in form submission. |
| `disabled` | boolean | false | Native disabled. Removes the control from the tab order and blocks activation. |
| `loading` | boolean | false | Shows a spinner, sets `aria-busy`, and keeps the button inert until the action resolves. |
| `leadingIcon` | icon name | none | Decorative icon placed before the label. Hidden from assistive technology. |
| `trailingIcon` | icon name | none | Decorative icon placed after the label. Hidden from assistive technology. |
| `as` | button \| a | button | Renders the styling on a link when the action is navigation. A link keeps `href` semantics. |
| `onClick` | function | - | Activation handler. Never used as the only accessible name for the control. |

## Component motion

Button motion is fast feedback only. It never gates the action and never runs while a control is disabled.

- Hover: background and border reach the hover step over `motion-fast` (120ms) with `ease-standard`.
- Press: active state responds immediately, then springs back over `motion-fast` when released.
- Focus: the 2px `primary-500` ring fades in over `motion-fast`; the ring is never animated as a moving outline.
- Loading: the spinner rotates continuously; it must not flash or change size between idle and loading.
- Reduced motion: transitions collapse to an immediate color change with no transform or rotation.

### Animated preview

The Code on Canvas source for the animated loading spinner is `pencil/scripts/spinner-anim.glsl`. It is a WebGL shader fill whose rotation is driven by the `@time` uniform, so it animates continuously on the canvas. Every loading state in the variant gallery uses this same shader fill, so all six spinners match the default-section demo. `pencil/scripts/spinner.js` remains a static radial-tick fallback for non-animated contexts. Runtime animation still belongs to the implementation layer and must respect reduced motion; `spinner-anim.glsl` is the preview, not the runtime contract.

## Component a11y

The button is a native control; add ARIA only to cover async and decoration gaps.

- Use the native `<button>` element. Never rebuild a button from a `div` or `span`.
- Always provide an accessible name through visible text; icon-only buttons require `aria-label`.
- Keep a visible focus ring: 2px `primary-500` with a 2px offset. Never remove the outline.
- Decorative leading and trailing icons use `aria-hidden`; meaningful icons carry their own label.
- Loading sets `aria-busy="true"` and disables activation instead of dropping focus; restore focus after completion.
- When `as="a"`, keep a real `href` and do not attach button-only behavior such as `type` or `disabled`.
- Contrast: on-primary text is at least 4.5:1 on `primary-600`, `secondary-600`, and `danger-600` fills.
- State is communicated by fill, border, label, and icon together, never by color alone.