# Button component

A native `<button>` (or `<a>` when it navigates) that triggers an action. Visual configuration is split into `variant` (type), `color`, and `size`. `primary` is the default action color, `accent` provides expressive emphasis, and semantic colors (`success`, `warning`, `info`, `danger`) carry feedback intent. The Pencil documentation frame is `Button component` in `pencil/mvp.pen`.

## Default component

The default button is a filled primary action (`variant="default"`, `color="primary"`, `size="default"`): IBM Plex Sans 600 at 14px, `radius-md`, `10px 16px` padding, a `primary-600` fill and border, and `theme-on-primary` text. It sits on the default surface with a 1px border so the shape survives high-contrast and reduced-color modes. The preview places it in a realistic form-footer cluster — filled primary "Save profile" beside an outline accent "Preview as recruiter" and a ghost primary "Skip for now" — which is the standard action order for profile editing.

`loading`, `leadingIcon`, and `trailingIcon` are boolean properties, not variants. `loading` swaps the leading icon slot for a spinner and uses the progressive form of the action label (for example "Saving…"). The icon booleans reserve decorative leading or trailing icon slots.

## Component variants

Variants combine three independent visual axes: **type** (`variant`), **color**, and **size**. Each type and color carries its full state set: `default`, `hover`, `focus`, `active`, and `disabled`. State is produced by the platform, not chosen by the author. Sizes live in the same variants board.

### Type (`variant`)

- **default** — filled surface using the selected color family for fill and border: 600 at rest, 700 on hover, 800 on active.
- **outline** — transparent surface with the selected color-600 border and label; hover fills color-50 with label color-700; active fills color-100 with border color-700 and label color-800.
- **ghost** — transparent fill and border with the selected color-600 label; hover fills color-50 with label color-700; active fills color-100 with label color-800.
- **link** — transparent fill and border with an underlined color-600 label; hover label color-700, active color-800.

### Color

- **primary** (default) — emerald brand action: `primary-600` → `primary-700` → `primary-800`.
- **accent** — violet expressive action: `accent-600` → `accent-700` → `accent-800`.
- **success** — confirmation or completion: `success-600` → `success-700` → `success-800`.
- **warning** — caution or attention: `warning-600` → `warning-700` → `warning-800`.
- **info** — contextual or educational: `info-600` → `info-700` → `info-800`.
- **danger** — destructive or blocking: `danger-600` → `danger-700` → `danger-800`. Never the only signal for a destructive action.

State columns:

- **default** — the resting type style.
- **hover** — fill and border advance one step deeper over `motion-fast`.
- **focus** — a 2px `primary-500` ring with a 2px offset, always visible. The ring is `primary-500` for every type and color, including danger; the button keeps its own family, so focus stays a single system-level affordance.
- **active** — fill and border advance a further step while pressed.
- **disabled** — filled uses a `neutral-300` fill and border with `neutral-500` text; outline keeps a transparent surface with a `neutral-300` border and `neutral-400` text; ghost and link keep a transparent surface with `neutral-400` text. Removed from the tab order.

### Size

Sizes set control height, padding, label size, and radius. Type, color, and state are independent of size.

- **xs** — 28px tall, `4px 10px` padding, 12px label, `radius-sm`.
- **sm** — 36px tall, `6px 14px` padding, 13px label, `radius-md`.
- **default** — `10px 16px` padding, 14px label, `radius-md`.
- **lg** — 48px tall, `12px 24px` padding, 16px label, `radius-md`.
- **full** — default metrics stretched to the container width.

## Component properties

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | default \| outline \| ghost \| link | default | Visual type. `default` is filled; outline, ghost, and link change surface and border treatment. |
| `color` | primary \| accent \| success \| warning \| info \| danger | primary | Color family. Filled uses 600→700→800; outline, ghost, and link use the family for border and label. |
| `size` | xs \| sm \| default \| lg \| full | default | Control height, padding, label size, and radius. `full` stretches to the container width. |
| `type` | button \| submit \| reset | button | Native button type. Submit and reset participate in form submission. |
| `disabled` | boolean | false | Native disabled. Removes the control from the tab order and blocks activation. |
| `loading` | boolean | false | Shows a spinner in the leading icon slot, uses the progressive label, sets `aria-busy`, and keeps the button inert until the action resolves. |
| `leadingIcon` | boolean | false | Shows a decorative leading icon slot before the label. Hidden from assistive technology. |
| `trailingIcon` | boolean | false | Shows a decorative trailing icon slot after the label. Hidden from assistive technology. |
| `as` | button \| a | button | Renders the styling on a link when the action is navigation. A link keeps `href` semantics. |
| `onClick` | function | - | Activation handler. Never used as the only accessible name for the control. |

## Component motion

Button motion is fast feedback only. It never gates the action and never runs while a control is disabled.

- Hover: background and border reach the hover step over `motion-fast` (120ms) with `ease-standard`.
- Press: active state responds immediately, then springs back over `motion-fast` when released.
- Focus: the 2px `primary-500` ring fades in over `motion-fast`; the ring is never animated as a moving outline.
- Loading: when `loading` is true the spinner rotates continuously in the leading icon slot; it must not flash or change size when toggled.
- Reduced motion: transitions collapse to an immediate color change with no transform or rotation.

### Animated preview

The Code on Canvas source for the animated loading spinner is `pencil/scripts/spinner-anim.glsl`. It is a WebGL shader fill whose rotation is driven by the `@time` uniform, so it animates continuously on the canvas. The boolean `loading` preview in the default section uses this shader fill. `pencil/scripts/spinner.js` remains a static radial-tick fallback for non-animated contexts. Runtime animation still belongs to the implementation layer and must respect reduced motion; `spinner-anim.glsl` is the preview, not the runtime contract.

## Component a11y

The button is a native control; add ARIA only to cover async and decoration gaps.

- Use the native `<button>` element. Never rebuild a button from a `div` or `span`.
- Always provide an accessible name through visible text; icon-only buttons require `aria-label`.
- Keep a visible focus ring: 2px `primary-500` with a 2px offset. Never remove the outline.
- Decorative icon slots (`leadingIcon` and `trailingIcon`) use `aria-hidden`; meaningful icons carry their own label.
- Loading sets `aria-busy="true"` and disables activation instead of dropping focus; restore focus after completion.
- When `as="a"`, keep a real `href` and do not attach button-only behavior such as `type` or `disabled`.
- Contrast: `theme-on-primary` text is at least 4.5:1 on every 600 fill across primary, accent, success, warning, info, and danger.
- State is communicated by fill, border, label, icon, and spinner together, never by color alone.
