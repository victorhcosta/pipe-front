# Dialog component

A modal window that interrupts the page for a focused task or decision. Header, body, and footer over a dimming overlay, with focus trapping and Escape to close. The Pencil documentation frame is `Dialog component` in `pencil/components.lib.pen` (in the `Primitives` group).

## Default component

A fluid panel (`width: 100%`, max 480px by default, at least 16px from the viewport edges) with `radius-lg`, a 1px `theme-border`, a large shadow, and a header (title, description, close), a body, and a footer with actions. The overlay dims the page behind.

## Component variants

Variants are grouped into size, type, state, and anatomy.

### Size

- **sm** — max 400px panel.
- **default** — max 480px panel.
- **lg** — max 640px panel.
- **full** — fills the container.

### Type

- **default** — a standard modal with title, description, body, and a footer of actions.
- **alert** — a centered icon, a question, a message, and a cancel plus destructive action; uses `role="alertdialog"`.
- **form** — a modal whose body holds form fields.

### State

The dialog itself is always modal; state reflects the action.

- **idle** — the resting dialog.
- **loading** — the confirm shows a spinner and the cancel is disabled; set `aria-busy`.
- **error** — an alert banner inside the body explains a failure with a retry.

### Anatomy

- **with close** — the default, with a close button in the header.
- **no close** — hide the close button to require a choice.
- **single action** — a footer with one action.

## Component properties documentation

Dialog renders `role="dialog"` with `aria-modal`. Alert uses `role="alertdialog"`. Focus is trapped while open and returned to the trigger on close.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `size` | sm \| default \| lg \| full | default | Max panel width: 400, 480, 640, or the container; fluid below the cap with a 16px viewport margin. |
| `type` | default \| alert \| form | default | Content structure. Alert uses `role="alertdialog"`. |
| `open` | boolean | false | Controlled visibility. |
| `showClose` | boolean | true | Shows the close button; hide it to require a choice. |
| `closeOnOverlay` | boolean | true | Clicking the overlay dismisses the dialog. |
| `closeOnEscape` | boolean | true | Escape closes the dialog. |
| `title` | string | - | Header title; wired to `aria-labelledby`. |
| `description` | string | - | Header description; wired to `aria-describedby`. |
| `footer` | node | - | Actions. Keep the primary action on the right. |
| `loading` | boolean | false | Busy confirm; set `aria-busy` and keep focus in the dialog. |
| `onOpenChange` | function | - | Called with the next open state on open or dismiss. |

## Component motion documentation

The dialog fades in with a small scale and leaves faster. The page behind only dims.

- Open: the overlay fades and the panel fades and scales from about 96% over `motion-normal` (200ms) with `ease-standard`.
- Close: the reverse over `motion-fast` (120ms); do not wait for it before restoring focus.
- The page behind the overlay does not move or reflow; only the dim layer changes.
- A loading confirm shows the spinner in place; the dialog does not resize.
- Reduced motion: fade only, no scale, and the overlay may appear instantly.

## Component a11y documentation

Dialog is a modal region; focus management is the core requirement.

- Use `role="dialog"` with `aria-modal="true"`; use `role="alertdialog"` for a destructive confirm that needs an immediate response.
- Name the dialog with `aria-labelledby` (the title) and, when useful, `aria-describedby` (the description).
- Move focus into the dialog on open (the first focusable element, or the dialog container); never autofocus a destructive action.
- Trap focus inside while open; Tab and Shift+Tab cycle within the dialog.
- Escape closes when `closeOnEscape`; clicking the overlay closes when `closeOnOverlay`. When a choice is required, disable both and hide the close button.
- Return focus to the element that opened the dialog when it closes.
- Make the background inert or `aria-hidden` while the dialog is open so screen readers stay in the modal.
- The close button needs an accessible name such as "Close"; an icon alone is not enough.
- Mark a busy confirm with `aria-busy` and keep focus in the dialog; announce errors in an alert region inside the body.
- Give the dialog a heading so its purpose is clear before its content is read.