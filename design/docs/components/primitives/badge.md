# Badge component

A small status label for counts, categories, and states. Pill-shaped, with semantic color types, soft/solid/outline appearances, and optional dot, icon, or dismiss. The Pencil documentation frame is `Badge component` in `pencil/components.lib.pen`.

## Default component

A pill with `radius-full`, `2px 8px` padding, and a 12px semibold label. The soft appearance pairs a light step background with a strong step text (for example `neutral-100` on `neutral-700`). A dot, icon, and dismiss control are hidden when unused.

## Component variants

Variants are grouped into type, size, state, and anatomy.

### Type × appearance

Type is the semantic color family; appearance is the treatment.

- **default** — `neutral`.
- **accent** — `accent` (violet), used sparingly.
- **success**, **warning**, **danger**, **info** — functional feedback families.

Appearances:

- **soft** (default) — light step background (`-100`) with strong step text (`-700`).
- **solid** — strong step background (`-600`) with white text.
- **outline** — transparent background, `-300` border, `-700` text.

### Size

Sizes set pill height, padding, and label together with the dot and icon.

- **sm** — `1px 6px` padding, 11px label, 5px dot, 10px icon.
- **default** — `2px 8px` padding, 12px label, 6px dot, 12px icon.
- **lg** — `4px 10px` padding, 13px label, 7px dot, 14px icon.

### State

State applies when the badge is interactive (a link, a filter, or a dismissible tag). Static status badges have no focus or disabled state.

- **default** — idle.
- **focus** — 2px `theme-focus` ring.
- **disabled** — muted surface with `neutral-400` text; not interactive.

### Anatomy

Optional parts: a status dot, a leading icon, and a dismiss control. A count is just text. Keep at most one leading indicator.

- **text only** — the label.
- **with dot** — a status dot before the label.
- **with icon** — a leading icon.
- **dismissible** — a trailing remove control.
- **count** — a numeric label (for example `12`).

## Component properties documentation

Badge is inline content. Render a `<span>` for status, or an `<a>` / `<button>` when it is interactive. Never communicate status by color alone.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | default \| secondary \| success \| warning \| danger \| info \| accent | default | Semantic color family. |
| `appearance` | soft \| solid \| outline | soft | Soft pairs a light step background with a strong step text; solid is a strong background with white text. |
| `size` | sm \| default \| lg | default | Pill height, padding, and label size. |
| `dot` | boolean | false | Status dot before the label. Keep at most one leading indicator. |
| `icon` | icon name | none | Leading icon. Usually omit the dot when an icon is present. |
| `dismissible` | boolean | false | Shows a remove control; the badge becomes interactive. |
| `children` | string | - | Visible text. A count is text with context in the label or a visually hidden suffix. |
| `as` | span \| a \| button | span | Inline span for status, or a link/button when interactive. |
| `href` | string | - | Destination when `as="a"`. |
| `onDismiss` | function | - | Called when the dismiss control is activated. |

## Component motion documentation

Badge is static content. Only interactive or removable badges animate.

- A static status badge does not animate; it changes color only when its underlying state changes.
- An interactive badge transitions hover and focus over `motion-fast` (120ms) with `ease-standard`.
- A dismissible badge fades and scales out over `motion-fast` when removed; return focus sensibly after removal.
- Do not pulse or loop a badge to draw attention; use a clear text label instead.
- Reduced motion: removals and hover are immediate with an opacity change only.

## Component a11y documentation

Badge is inline text; it must be understandable without relying on color.

- Render a `<span>` for status; use an `<a>` or `<button>` only when the badge is interactive, with the matching keyboard behavior.
- Never use color alone to convey status; include a text label ("Active", not just a green dot) or a visually hidden suffix.
- A status dot is decorative and must carry no meaning by itself; keep the meaning in the label.
- A dismiss control is a button with an accessible name such as "Remove Product Design".
- A count badge needs context in its label or a visually hidden suffix (for example "12 unread").
- Verify contrast: the strong step text on the light step background must meet WCAG AA; solid badges use white on the strong step.
- Do not use a badge as a form control or an input.
- Keep the label short; long text belongs in the surrounding content, not in a badge.