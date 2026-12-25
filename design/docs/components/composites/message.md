# Message

One row in an inbox or notifications list: avatar or system icon, sender, preview text, timestamp, unread state, and optional row actions.

Message is a **Composite**. It is a list item, not a Bubble: no tail, no conversation background, and it never wraps content into a chat shape.

Pencil source: `Message component` frame (`duuEB`) in `pencil/components.lib.pen`, reusable component `Message`.

## Default component

One Message row: unread dot, avatar, sender with role, a one-line preview, and the timestamp on the right. The default example is a mentoring inbox — message from "Ana Souza · Mentor(a)" about mock interview feedback, unread, 14:32.

Structure:

- **Unread Dot** — 8×8 ellipse, `primary-600`. Decorative only; hidden when read.
- **Avatar** — reusable Avatar instance (initials or icon). Disabled when the leading element is the system icon.
- **System Icon** — tinted circular icon (`info-100` surface, `info-600` Lucide icon) shown when `type="system"` instead of the avatar.
- **Content** — sender (14px/700 unread, 14px/600 read), preview text (13px, `theme-text-secondary`), and an optional attachment chip (paperclip + file name).
- **Meta** — timestamp, 12px/600 `theme-text-secondary`, rendered as `<time>`.
- **Actions** — reply and archive icon buttons, hidden until hover or focus-within.

The preview scene is an inbox list: a "Hoje" grouping header, the default unread row, a read row, a tinted system announcement, an "Ontem" header, and a second read row.

## Component variants

Semantic variants are grouped separately from sizes and states. Mutually exclusive variants are never combined in a single sample.

### Type

- **direct** — avatar for people; sender, preview, timestamp.
- **system / announcement** — Lucide icon (megaphone) on a tinted `info-50` row background instead of an avatar.
- **with attachment** — direct message plus the paperclip chip and file name under the preview.

### Size

- **default** — standard inbox density (12×16 padding, 40px avatar, 14/13/12px type).
- **sm** — compact density for dense notification lists (8×12 padding, 32px avatar, 13/12/11px type). Never a bare `s`.

### State

- **unread** — `primary-600` dot plus a bolder sender name (700).
- **read / muted** — no dot; sender at 600; preview stays secondary.
- **selected** — `theme-surface-muted` fill with a `primary-500` 1px inner border.
- **hover actions** — reply and archive icon buttons revealed on row hover or focus-within.
- **time grouping header** — a "Hoje" label rendered above the row as a list heading, never inside the row.

## Component properties documentation

| Property   | Values                             | Default  | Description                                                                     |
| ---------- | ---------------------------------- | -------- | ------------------------------------------------------------------------------- |
| `type`     | direct \| system                   | direct   | Leading element: an avatar for people, a tinted icon for system announcements.   |
| `size`     | default \| sm                      | default  | Row density. `sm` compacts padding, avatar, and type. Never a bare `s`.         |
| `state`    | unread \| read \| muted \| selected | unread  | Unread shows the `primary-600` dot and a bolder sender; selected lifts the row. |
| `timestamp` | HH:mm \| dd/mm/yyyy               | HH:mm    | Rendered inside a `time` element with a machine-readable `datetime`.            |
| `attachment` | boolean                          | `false`  | Shows a paperclip and the file name under the preview text.                     |
| `actions`  | none \| hover                      | none     | Reply and archive icon buttons revealed on row hover or focus-within.           |
| `grouping` | none \| header                     | none     | A Hoje/Ontem label rendered above the row as a list heading, not inside it.     |

## Component motion documentation

Motion is quiet: feedback lives on the row itself. Nothing scrolls, flashes, or reflows the list.

- Row hover: background transitions from `theme-surface` to `theme-surface-muted` over `motion-fast` (120ms) with `ease-standard`. No scale, no shadow lift.
- Unread dot: fades in from 0 to full opacity over 150ms with `ease-standard` when a row becomes unread; it never blinks or pulses.
- New message row: enters with opacity 0→1 plus an 8px upward slide over `motion-normal` (200ms) ease-out, then settles. The list does not re-animate existing rows.
- Hover actions: reply and archive buttons fade in over `motion-fast` (120ms); they are laid out before the animation so the timestamp never shifts.
- Reduced motion: replace the slide and fades with an immediate state change or an opacity-only transition; keep every state change perceivable without movement.

## Component a11y documentation

Message is list content first: real text, programmatic unread state, and reachable actions. The dot is decoration only.

- List semantics: messages render inside `ul`/`li` (or `ol`); each Message is one `li`. Grouping headers such as "Hoje" are headings, not rows.
- Unread is never color-only: the accessible name includes "não lida" (for example `aria-label="Ana Souza — mensagem não lida"`) and the `primary-600` dot is `aria-hidden`.
- The sender name and preview are real selectable text, not part of an image or an icon-only control.
- Timestamps use `time` with a machine-readable datetime, e.g. `<time datetime="2026-10-14T14:32">14:32</time>`.
- The whole row is one link or button to the conversation with an accessible name combining sender and preview; focus is visible with the `primary-500` ring.
- Hover actions are real buttons with accessible names (Responder, Arquivar); they also appear on `focus-within` so keyboard users can reach them.
- Selected rows expose `aria-current="true"` (or `aria-selected` in a listbox) — never background color alone.
- Preview truncation keeps the full text available to assistive technology; muted state must still meet WCAG 2.1 AA contrast against its surface.
