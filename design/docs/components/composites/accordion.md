# Accordion component

A stack of headers that expand to reveal a section's content, keeping long content scannable and compact. The Pencil documentation frame is `Accordion component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A vertical stack of triggers separated by 1px `theme-border-subtle` dividers inside one bordered surface. The first item is expanded; items are never shown as detached cards.

The surface uses `fill theme-surface`, `radius-md`, and a 1px `theme-border`. Each trigger is a 14x16px padded row with a 14px weight-600 label in `theme-text-primary` and an 18px chevron in `theme-text-secondary`. The expanded panel sits directly below its trigger inside the same item, with 14px `theme-text-secondary` text at a 1.5 line height. The preview shows a career-management scene: a "Job application questions" stack where one item is open.

## Component variants

Variants are grouped into type, state, and size. Type sets how many panels stay open together, state covers the disclosure, and size sets trigger density.

### Type

- **single-open** (default) — only one panel stays open; opening another closes the previous one.
- **multiple-open** — every panel stays open until the user closes it.

### State

- **collapsed** — all panels are hidden.
- **expanded** — one panel is revealed below its trigger and the chevron rotates 180 degrees.
- **disabled** — triggers are removed from the tab order and dimmed; their panels stay collapsed.

### Size

- **default** — 14px labels with 14x16px triggers.
- **compact** — 12px labels and 10x14px triggers for dense lists.

## Component properties documentation

Accordion exposes its open policy, size, controlled and uncontrolled open state, and disabled behavior. Content is a list of items, each with a trigger and a panel.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | single-open \| multiple-open | single-open | Only one panel stays open at a time; multiple-open allows several. |
| `size` | default \| compact | default | Trigger density and label size. |
| `open` | string[] | [] | Controlled list of open item ids. |
| `defaultOpen` | string[] | [] | Items open on first render for uncontrolled use. |
| `collapsible` | boolean | true | Whether an open item can be closed again. |
| `disabled` | boolean | false | Disables every trigger and removes it from the tab order. |
| `headingLevel` | 2 \| 3 \| 4 | 3 | Heading level of the trigger for the page outline. |
| `onChange` | function | - | Called with the next list of open item ids. |

## Component motion documentation

Disclosure stays calm: one height transition with a rotating chevron. Nothing else on the page moves.

- Panel height opens and closes over `motion-slow` (300ms) with `ease-standard`; the chevron rotates 180 degrees in the same interval.
- Hover and press feedback on the trigger uses `motion-fast` (120ms); the focus ring is the standard 2px `primary-500` ring with 2px offset.
- Collapsed panels are removed from the accessibility tree after the transition, so they are never focusable while hidden.
- With `prefers-reduced-motion`, the panel appears immediately and only opacity may change; the chevron switches without rotation.
- In single-open only the closing and opening panels animate; in multiple-open each panel animates independently.

## Component a11y documentation

Accordion follows the disclosure pattern: real buttons, explicit expanded state, and each panel linked to its trigger.

- Each trigger is a native button with `aria-expanded` and `aria-controls` pointing at its panel; the panel is a region labelled by the trigger.
- Enter and Space toggle the focused trigger; Up and Down arrows move focus between triggers without opening them.
- Home and End move focus to the first and last trigger; Tab moves into an expanded panel and on to the next control.
- The chevron is decorative and `aria-hidden`; open state is conveyed by `aria-expanded`, never by rotation or color alone.
- A disabled trigger uses the `disabled` attribute, is skipped by keyboard navigation, and its panel stays collapsed.
- Toggling never moves focus; the trigger keeps focus so screen-reader users hear the revealed panel next.
- The panel region is labelled by its trigger text, and trigger headings use the documented `headingLevel`.
