# State block component

Generic loading / empty / error panel for content areas in the shell. One structure — 48px icon slot, title, description and a single optional action — with three tones. State is always textual and announced, never color- or motion-only.

> Pencil source: `pencil/flows/access-shell.pen` (component declared during GUI-17 while the app editor was locked to the flow file; it must be moved into `components.lib.pen`, Composites row, and this page updated together — same-change rule of `design/AGENTS.md`). The dedicated `Loading` (overlay/inline/spinner) and `Empty` components remain in the library for full-view and marketing contexts.

## Default component

A centered panel on `$theme-surface` with `$radius-lg` corners: 48px icon slot (24px icon), title 20 / semibold, description 16 / 1.5 and an optional action slot. Default demo tone is empty: "Nothing here yet" with a primary "Retry" action in the slot.

## Component variants (tones)

- **Loading**: spinner icon, busy label and description; the action slot is hidden entirely. Exposes `role="status"` with `aria-live="polite"`.
- **Empty**: illustration icon ("inbox" family), invitation title and description; the action invites the first step ("Create your first goal").
- **Error**: alert icon, message that names the failing section and exactly one action ("Retry"). Announced politely on mount; assertive only on content swaps after user-triggered retries.

## Component properties documentation

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `tone` | `loading` \| `empty` \| `error` | `empty` | Selects icon, copy defaults and the action slot behavior. |
| `title` | string | tone default | One short sentence, 20 / semibold, `h2` in page context. |
| `description` | string | tone default | Explains the state and the next action, 16 / 1.5, wrapped, centered. |
| `icon` | icon slot | tone default | `loader` (loading), `inbox` (empty), `circle-alert` (error); decorative. |
| `action` | action slot | tone default | One primary button max; hidden entirely when `tone="loading"`; in the flow file the Error tone uses a primary Button instance ("Retry"). |

## Component motion documentation

- The loading icon rotates continuously (1s per turn); it never pulses or scales the block.
- State-to-content swaps fade over `motion-fast` (150ms, ease-standard); nothing else on the page moves.
- `prefers-reduced-motion`: static loader icon; fades are replaced by an instant swap.

## Component a11y documentation

- The panel container exposes `role="status"` with `aria-live="polite"` for loading; error announcements use `assertive` only after the user retries.
- Never convey state by color alone: the icon, the title and the description are always visible text.
- The action button is the only focusable element. During loading, focus stays with the trigger that started the wait when it remains visible.
- Contrast: title `$theme-text-primary`, description `$theme-text-secondary` on `$theme-surface` — both AA; the retry CTA uses `$theme-on-primary` on `$primary-600`.
