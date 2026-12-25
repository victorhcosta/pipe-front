# Card component

The first composite: a surface that groups related content into a header, body, and footer, with optional media. Composed from primitives such as Button, Badge, and Avatar. The Pencil documentation frame is `Card component` in `pencil/components.lib.pen`.

## Default component

A 340px surface with `radius-lg`, a 1px `theme-border`, a soft shadow, and 20px padding. The header holds a title and description; the footer holds actions, aligned to the end. Media and footer slots are hidden when unused.

## Component variants

Variants are grouped into type, size, state, and composition.

### Type

- **default** — surface with a border and a soft shadow.
- **elevated** — no border; a larger shadow for emphasis.
- **outlined** — border only; no shadow.
- **media** — a media block above the content.
- **interactive** — the whole card is clickable; hover raises it and focus shows a ring.

### Size

Sizes set the content padding.

- **sm** — 14px padding; dense lists.
- **default** — 20px padding; most pages.
- **lg** — 28px padding; a hero or detail card.

### State

State applies to the interactive card.

- **default** — resting border and shadow.
- **hover** — the shadow lifts; the card never changes size.
- **focus** — 2px `theme-focus` ring plus the shadow.
- **selected** — `primary-600` border (for the active card in a set).
- **disabled** — muted surface; actions are disabled.

### Composition

Cards are built from primitives: Avatar and Badge in the header, Button and Checkbox in the body and footer.

- **profile** — Avatar + name + role, a Badge, and a footer with two actions.
- **goal** — a metric label, a large value, a trend Badge, and a progress track.
- **task** — a Checkbox with a title, a description, and a footer with a due Badge and a button.

## Component properties documentation

Card is a composite surface. It groups header, body, footer, and optional media; the interactive type turns the whole card into one action.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | default \| elevated \| outlined \| media \| interactive | default | Surface treatment and whether the card is clickable. |
| `size` | sm \| default \| lg | default | Content padding: 14px, 20px, or 28px. |
| `interactive` | boolean | false | Whole card acts as one action; adds hover, focus, and selected. |
| `selected` | boolean | false | Marks the active card in a set. |
| `disabled` | boolean | false | Removes interaction for an interactive card. |
| `as` | article \| div \| a \| button | div | Use `article` when the card is a named content region. |
| `href` | string | - | Destination when the card is a link. |
| `header` | node | - | Title and description; the title is the card's heading. |
| `media` | node | - | Optional image or media block above the content. |
| `footer` | node | - | Actions, aligned to the end by default. |

## Component motion documentation

A static card does not move. An interactive card lifts on hover and settles on press; media may scale subtly.

- Hover raises the shadow over `motion-fast` (120ms) with `ease-standard`; the card never changes size.
- Focus fades the ring in over `motion-fast`; the ring complements the shadow, it does not replace it.
- Press settles the shadow toward its resting value over `motion-fast`.
- Selected changes the border and ring color over `motion-fast`.
- Optional media zoom stays within about 2% over `motion-normal` and is disabled under reduced motion.
- Reduced motion: no lift or zoom; hover and focus change color and ring only.

## Component a11y documentation

Card is a named content region; an interactive card must expose exactly one action without nesting other interactive elements.

- Use `<article>` with an accessible name from the card heading when the card is a content region.
- Give every card a heading (the title) so it can be navigated by heading.
- For an interactive card, expose a single action. Use a stretched link over the title and keep it the only focusable target inside; avoid nested links or buttons that steal the name.
- Do not nest other interactive controls inside a clickable card unless they are separate, clearly focusable, and stop propagation.
- Show a visible focus ring on the interactive card; do not rely on the shadow alone to signal interactivity.
- Media images need alt text (or `alt=""` when decorative and the title conveys the meaning).
- When the card contains a form, wrap it in a `fieldset` with a `legend` rather than an interactive card.
- Keep contrast for the title, body, and any badge text on the card surface.
- If the card is selectable, expose `aria-selected` or a checkbox rather than relying on the border color.