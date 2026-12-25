# Separator component

A thin rule that divides content, horizontally or vertically. Subtle, default, and strong weights, with an optional centered label. The Pencil documentation frame is `Separator component` in `pencil/components.lib.pen`.

## Default component

A 1px `theme-border` rule. It fills its container horizontally, or stands 1px wide with a fixed height when vertical. It is decorative and carries no content of its own.

## Component variants

Variants are grouped into orientation, appearance, type, and size. Separator is non-interactive, so it has no states.

### Orientation

- **horizontal** (default) — divides stacked content; fills the container width.
- **vertical** — divides inline content; 1px wide with a set height.

### Appearance

- **subtle** — `theme-border-subtle`.
- **default** — `theme-border`.
- **strong** — a 2px `theme-border`.

### Type

- **line** (default) — a plain rule.
- **labeled** — a rule with a centered label (for example "OR CONTINUE WITH").

### Size (spacing)

Size is the vertical rhythm around a horizontal separator: `sm` (8px), `default` (16px), and `lg` (24px).

## Component properties documentation

Separator is decorative by default. Promote it to a semantic separator only when it carries meaning in the accessibility tree.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | horizontal \| vertical | horizontal | Direction of the rule. Vertical is fixed width with a set height. |
| `appearance` | subtle \| default \| strong | default | Weight: `border-subtle`, `border`, or a 2px `border`. |
| `type` | line \| labeled | line | A plain rule, or a rule with a centered label. |
| `label` | string | - | Text shown in the middle of a labeled separator. |
| `size` | sm \| default \| lg | default | Surrounding spacing: 8px, 16px, or 24px. |
| `decorative` | boolean | true | When true, the rule is `aria-hidden`; when false, it is `role="separator"`. |
| `as` | hr \| div | hr | Use `hr` for a thematic break; a `div` carries `role="separator"` when semantic. |

## Component motion documentation

Separator is static. It never animates.

- There is no animation in any state; the rule does not fade, grow, or move.
- Do not reveal separators on scroll or stagger them.
- If a section collapses, the separator disappears with its section; it does not animate on its own.
- Reduced motion: nothing changes.

## Component a11y documentation

Separator is decorative by default; promote it only when it divides meaningful groups.

- Use `<hr>` for a thematic break in prose; it carries the implicit separator role.
- For a pure layout line, mark it `aria-hidden="true"` so it is not announced.
- For a structural divider between groups, use `role="separator"` and set `aria-orientation` when vertical.
- A separator is never a substitute for a heading; keep headings and labels as the real grouping signal.
- The labeled separator's text is real content; keep it readable and in the reading order.
- Vertical separators between inline links are decorative; expose the links, not the line.
- Decorative rules are exempt from contrast requirements, but keep them visible enough to read as a divider.
- Do not put interactive content inside a separator.