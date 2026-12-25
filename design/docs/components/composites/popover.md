# Popover component

A panel anchored to a trigger that holds rich content: text, a small form, settings, or a menu. Non-modal, dismissed by Escape, an outside click, or a close action. The Pencil documentation frame is `Popover component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A fluid panel capped at `calc(100vw - 32px)` (280px by default) with `radius-lg`, a 1px `theme-border`, a large shadow, and 16px padding. It holds a title and content, with an optional footer of actions. It floats above the page, anchored to its trigger.

## Component variants

Variants are grouped into placement, type, size, and state.

### Placement

- **bottom** (default) — panel below the trigger.
- **top** — panel above the trigger.
- **left** — panel to the left of the trigger.
- **right** — panel to the right of the trigger.

`align` positions the panel along the anchor side, and `offset` sets the gap (8px by default).

### Type

- **content** — a title and rich content; uses `role="dialog"`.
- **with footer** — adds a footer of actions.
- **menu** — a list of actions; uses `role="menu"` with roving focus.

### Size

- **sm** — max 240px; a menu or short list.
- **default** — max 280px; the common case.
- **lg** — max 340px; a small settings form.

### State

- **closed** — only the trigger is shown.
- **open** — the trigger plus the anchored panel.

A popover is non-modal: the page stays interactive and there is no focus trap.

## Component properties documentation

Popover is non-modal. It floats above the page, is anchored to a trigger, and is dismissed on Escape or an outside click. Use `role="dialog"` for content, `role="menu"` for menus.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | content \| menu \| form | content | Content structure; selects `role="dialog"` or `role="menu"`. |
| `size` | sm \| default \| lg | default | Max panel width: 240, 280, or 340px, always capped at `calc(100vw - 32px)`. |
| `placement` | top \| bottom \| left \| right | bottom | Side of the trigger the panel anchors to. |
| `align` | start \| center \| end | start | Alignment along the anchor side. |
| `offset` | number | 8 | Gap between the trigger and the panel in pixels. |
| `open` | boolean | false | Controlled visibility. |
| `showArrow` | boolean | false | Draws a small pointer toward the trigger. |
| `title` | string | - | Header title; wired to `aria-labelledby`. |
| `closeOnEscape` | boolean | true | Escape closes the popover. |
| `closeOnOutside` | boolean | true | A click outside closes the popover. |
| `onOpenChange` | function | - | Called with the next open state on open or dismiss. |

## Component motion documentation

The popover fades and scales slightly from its anchor. The page never moves.

- Open: the panel fades and scales from about 96% over `motion-fast` (120ms) with `ease-standard`, starting from the anchor side.
- Close: the reverse over `motion-fast` (120ms); do not wait for it before restoring focus.
- Placement changes reposition instantly; do not animate the panel sliding across the screen.
- The page behind does not shift; the popover floats above it.
- Reduced motion: fade only, no scale.

## Component a11y documentation

Popover is non-modal; unlike a dialog it does not trap focus, but it still needs a name and predictable dismissal.

- Choose the role with the content: `role="dialog"` for a content or form panel, `role="menu"` for a list of actions.
- The trigger sets `aria-haspopup` (dialog or menu) and `aria-expanded` to reflect the open state.
- Give the panel an accessible name from its title with `aria-labelledby`, or an `aria-label`.
- Open from the trigger; do not autofocus the first control unless it is a form, and when it is, move focus into the panel.
- Escape closes and returns focus to the trigger; a click outside also closes it.
- A menu popover uses roving focus and arrow keys; a content popover is reached with Tab and does not trap focus.
- Return focus to the trigger on close so keyboard users do not lose their place.
- Do not put essential information only in a popover; it can be missed and is easy to dismiss accidentally.
- Keep the content brief; long or critical content belongs on the page or in a dialog.