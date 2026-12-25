# Toast component

A brief, non-blocking message anchored to a viewport corner. It confirms an action or reports a status, then dismisses itself without taking over the page. The Pencil documentation frame is `Toast component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A 360px card (`min(360px, calc(100vw - 32px))`) on `theme-surface` with `radius-md`, a 4px semantic left accent over a 1px neutral border, and a soft shadow. It holds a 20px status icon, a 14px/600 title, and an optional 13px description, plus an optional inline action and close control. Toasts stack at most three deep and auto-dismiss.

The anchored scene shows an Applications list with the toast pinned to the bottom-right corner.

## Component variants

Variants are grouped into intent, layout, state, and viewport.

### Intent

- **success** (default) — "Application sent" — `success-600` accent and check icon.
- **info** — "Interview scheduled" — `info-600` accent and info icon.
- **warning** — "Offer deadline approaching" — `warning-600` accent and alert-triangle icon.
- **danger** — "Couldn't upload resume" — `danger-600` accent and x-circle icon.
- **neutral** — "Profile viewed" — `neutral-600` accent and bell icon.

Every intent pairs its semantic color with a distinct icon and readable text; color alone is never the signal.

### Layout

- **title only** — a single outcome line.
- **title + description** (default) — adds one line of supporting detail.
- **with inline action** — adds an action such as Undo without moving focus.
- **with close button** — adds a dismiss control; Escape also dismisses.

### State

- **visible** — a single toast anchored to the corner.
- **stacked (max 3)** — older toasts recede under newer ones.
- **dismissing** — the toast fades out and frees its space.

A toast is non-modal: the page stays interactive, focus is never trapped, and a toast never steals focus.

### Viewport

- **desktop** (default) — the 360px card (capped at `min(360px, calc(100vw - 32px))`) anchored to the viewport corner from `position`. Use at `md` (768px) and above, where a corner toast stays clear of the reading path.
- **mobile** — a full-width bar pinned to the top edge with safe-area padding; only the newest toast is visible and the rest collapse to a count. Use below `md`, where corners are cramped and a top bar clears both thumb reach and the keyboard.

## Component properties documentation

Properties expose behavior, not styling. `intent`, `layout`, and `viewport` are independent axes; `duration`, `pauseOnHover`, and `role` control timing and assistive behavior.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `intent` | success \| info \| warning \| danger \| neutral | success | Semantic family for the left accent, icon, and tone. |
| `layout` | title \| title + description \| with action \| with close | title + description | Which optional regions of the toast are rendered. |
| `title` | string | — | Required outcome statement; one short line. |
| `description` | string | — | Optional supporting detail shown under the title. |
| `action` | text + handler | — | Inline action such as Undo; it does not move focus. |
| `dismissible` | boolean | true | Shows a close control; Escape also dismisses. |
| `duration` | number (ms) | 5000 | Auto-dismiss delay; 0 keeps the toast until dismissed. |
| `pauseOnHover` | boolean | true | Pauses the timer while hovered or focused. |
| `position` | top-right \| top-left \| bottom-right \| bottom-left | bottom-right | Viewport corner the stack anchors to. Ignored when `viewport` is `mobile`. |
| `viewport` | desktop \| mobile | desktop | Corner card (desktop) or full-width top bar with safe-area padding (mobile). |
| `maxVisible` | number | 3 | Toasts shown before the stack collapses to a count. |
| `role` | status \| alert | status | Live region role: status is polite, alert is assertive. |

## Component motion documentation

Motion makes the toast noticeable without stealing attention. State changes use `motion-normal`, exits use `motion-fast`, and reduced motion is always honored.

- Enter: the toast fades from 0 to 100% opacity and rises 8px from its anchored edge over `motion-normal` (200ms) with `ease-standard`.
- Exit: it fades out and drops 8px over `motion-fast` (120ms) with `ease-standard`; the closing toast keeps its space until removal so the stack does not jump.
- Stack: when a toast is added or removed, the remaining toasts shift with a `motion-normal` (200ms) height transition; there is no continuous animation.
- Timer: auto-dismiss is a 5000ms delay before the exit transition, not a transition itself; `duration="0"` keeps the toast until it is dismissed.
- Hover and focus: pause the auto-dismiss timer and mark the toast as hovered; the remaining time resumes when the pointer or focus leaves.
- Reduced motion: with `prefers-reduced-motion` the enter and exit become opacity-only with no vertical shift.
- Viewport: in `mobile` the bar uses the same enter and exit from the top edge; the `desktop` ↔ `mobile` switch at the breakpoint is instant, with no cross-fade.

## Component a11y documentation

A toast is a live region, not a dialog. It must be announced, must not trap or steal focus, and must never rely on color alone.

- Use `role="status"` with `aria-live="polite"` for confirmations such as "Application sent"; reserve `role="alert"` with `aria-live="assertive"` for urgent errors.
- Announce the title and description as one message and give the region an accessible name; an icon-only toast still needs a text label.
- Never communicate intent through color alone: each intent pairs its semantic color with a distinct icon and readable text.
- The inline action and the close control are native buttons with visible labels; the close button exposes an accessible name such as "Dismiss".
- A toast never steals focus: focus stays on the user's current control, and Escape dismisses the focused toast.
- Auto-dismiss is paused while the toast is hovered or focused, and can be turned off with `duration="0"` for important messages.
- The stack is a single live region; previously announced toasts are not re-announced when the stack changes.
- Reduced motion is respected; messages remain fully readable without any movement.
- In `mobile` viewport the bar respects the safe-area inset so nothing is clipped by system chrome, it never covers the focused control, and it stays a single polite live region with the stack collapsed to a count.
- Text and controls meet WCAG 2.1 AA contrast, and secondary text stays on the surface rather than on the semantic color.
