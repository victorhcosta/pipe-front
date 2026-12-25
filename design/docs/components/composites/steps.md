# Steps component

A progress indicator for a multi-step task that shows where the user is and what comes next. It renders an ordered sequence of markers and connectors with per-step state. It is a progress indicator, not navigation. The Pencil documentation frame is `Steps component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A four-step career onboarding, `Profile → Target role → Review → Publish`, shown as an ordered sequence with connectors between steps and clear state markers: a check for a complete step, a filled ring for the current step, and a muted marker for upcoming steps. Each step pairs its marker with a visible label; connectors fill between markers as the task advances. Steps are fluid: each step shares the row width equally (`flex: 1`) with a 96px minimum; connectors stretch with their step.

The preview shows the sequence inside a "Set up your career plan" onboarding scene, above the current step card and a `Back` / `Continue` action pair.

## Component variants

Variants are grouped into orientation, state, and type. Keep one orientation, one state per step, and one marker type within a single sequence.

### Orientation

- **horizontal** (default) — the sequence flows left to right. Use for short onboarding and checkout flows.
- **vertical** — the sequence flows top to bottom. Use when steps have descriptions or the container is narrow.

### State

- **complete** — a `primary-600` marker with a check; the connector to the next step is `primary-600`.
- **current** — a filled ring: `theme-surface` with a 2px `primary-600` stroke. Marked with `aria-current="step"`.
- **upcoming** — a muted marker (`theme-surface-muted` with a `theme-border` stroke) and a muted connector.
- **error / warning** — a `danger-600` or `warning-600` marker with an alert icon and a short hint. Never color alone.

### Type

- **numbered** (default) — markers show the step number, replaced by a check when complete.
- **dotted / icon** — markers show an icon for each step (for example user, target, file-check, send).

## Component properties documentation

Steps is an ordered progress indicator, not navigation. It exposes orientation, marker type, per-step state, and content. The sequence carries an accessible name and marks the current step.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `orientation` | horizontal \| vertical | horizontal | Direction the sequence flows. |
| `type` | numbered \| icon | numbered | Marker style: a number or an icon. |
| `state` | complete \| current \| upcoming \| error | upcoming | Status of a single step; sets its marker and connector style. |
| `label` | string | - | Step name shown with the marker. |
| `description` | string | - | Optional hint shown in vertical orientation and read by assistive tech. |
| `interactive` | boolean | false | When true, completed steps become links back to a visited step. |
| `aria-current` | step \| omitted | step | Set on the current step only. |
| `aria-label` | string | "Progress" | Accessible name for the ordered list. |

## Component motion documentation

Moving between steps is quiet and continuous: the marker and its connector settle into the new state without moving the layout.

- State changes animate over `motion-normal` (200ms) with `ease-standard`: marker fill, check, and connector color transition together.
- The connector to a newly completed step fills left-to-right (horizontal) or top-to-bottom (vertical) over `motion-normal` (200ms); the marker itself does not move.
- Changing orientation re-lays out instantly without animating positions, so the new flow is readable at once.
- Respect `prefers-reduced-motion`: replace the connector fill with an immediate color change and keep at most an opacity transition.
- Never pulse or continuously animate the current step; a progress indicator must stay calm.

## Component a11y documentation

Steps reports progress through a task. It is an ordered list, not a navigation control, and every state must be available without relying on color.

- Render as an ordered list (`ol`/`li`); it is a progress indicator, not navigation.
- Set `aria-current="step"` on the current step only; do not use tab semantics.
- Each step needs a visible label; never rely on marker color, number, or icon alone.
- Announce state in text, such as complete, current, upcoming, or error, in addition to the shape.
- Flagged steps expose an error message, and `aria-invalid` where the step is an input.
- If interactive, steps are buttons or links with visible focus in `primary-500`; otherwise they are non-interactive list items.
- Give the list an accessible name, for example `aria-label="Onboarding progress"`.
- Keep text and marker contrast at WCAG 2.1 AA in both light and dark themes.
