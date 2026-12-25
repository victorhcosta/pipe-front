# Carousel component

A paged sequence of slides with navigation and position controls for exploring several items in one spot. It moves content without moving the page and can always be stopped. The Pencil documentation frame is `Carousel component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A paged sequence of learning-path cards. The default shows three slides with previous and next arrows and a centered dot group; the position label is off unless `showPositionLabel` is enabled. One slide is active while its neighbours peek in from the edges. The `Carousel` node is reusable; its viewport clips the track, the active card is full width (460px), and the two neighbours are narrower (280px each).

The preview places the carousel in a "Featured learning paths" scene on `theme-surface` with a `theme-border-subtle` border, below a heading and a short description, and enables `showPositionLabel` so the position label (e.g. "1 of 3") appears beside the dots.

## Component variants

Type sets how many slides stay visible. Controls choose the navigation surface. State covers the ends of the track and the paused state.

### Type

- **single slide** — one card fills the viewport.
- **multi-item peek** — the active card is full width and both neighbours peek in at the edges.

### Controls

- **arrows only** — Previous and Next buttons.
- **dots only** — one dot per slide; the active dot is `primary-600`.
- **arrows + dots** — both navigation surfaces together.
- **showPositionLabel = true** — dots plus a position label (e.g. "2 of 5") beside them; the default keeps the label off.

### State

- **first slide** — Previous is disabled.
- **middle slide** — both arrows are enabled.
- **last slide** — Next is disabled.
- **paused** — autoplay stopped, shown with a paused badge while the position is held.

## Component properties documentation

Carousel composes a track, optional arrows, an optional dot group, and a position label. Its properties are behavioural; the visual surface comes from the surrounding content.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | single \| multi-item | single | Single slide, or several items visible with neighbours peeking at the edges. |
| `controls` | arrows \| dots \| both \| none | both | Which navigation controls render below the track. |
| `slidesPerView` | 1 \| number | 1 | Number of fully visible slides; above 1 introduces the peek. |
| `loop` | boolean | false | Wraps from the last slide back to the first. |
| `autoplay` | boolean | false | Advances slides automatically on an interval. |
| `interval` | number (ms) | 5000 | Delay between automatic advances. |
| `pauseOnHover` | boolean | true | Pauses autoplay while the pointer is over the carousel. |
| `pauseOnFocus` | boolean | true | Pauses autoplay while focus is inside the carousel. |
| `showPositionLabel` | boolean | false | Shows the position label beside the dots when enabled (e.g. "1 of 3"). |
| `label` | string | "Carousel" | Accessible name for the carousel region. |
| `onSlideChange` | (index) => void | — | Fires when the active slide changes. |

## Component motion documentation

Motion shows which slide is leaving and which is arriving. It is short, directional, and never required to read the content.

- Slide change: the track translates to the active slide over `motion-slow` (300ms) with `ease-standard`; width and layout do not animate.
- Controls: arrows and dots change colour and scale over `motion-fast` (120ms) with `ease-standard` on hover and press.
- Autoplay: advances on the configured interval with the same 300ms translation; the position label updates without a separate animation.
- Pause: autoplay pauses immediately on hover, focus, or a press on a control and resumes after a short delay once the pointer and focus leave.
- Reduced motion: with `prefers-reduced-motion` the track snaps to the active slide or cross-fades with opacity only, and autoplay does not run.

## Component a11y documentation

Carousel moves content without moving the page. Every control is keyboard reachable, the position is exposed as text, and movement can always be stopped.

- The carousel is a region with `role="region"` and an accessible name taken from `label`; it does not trap focus.
- Keyboard: Left and Right arrows move one slide, Home and End jump to the first and last slide, and focus stays on the control that was used.
- Arrow buttons have accessible names and use the disabled state at the ends instead of being removed from the DOM.
- Dots are buttons named "Go to slide n"; the active dot exposes its state with `aria-current`, so position is never colour-only.
- Slide changes are announced through a visually hidden polite live region without moving focus.
- Autoplay must be pausable and must stop on hover, focus, and `prefers-reduced-motion`; essential content never lives only in an auto-advancing slide.
- Focus reaches every control and every interactive element inside the visible slides; off-screen slides keep their logical order.
- Touch: swipe is supported and every control meets the WCAG 2.1 AA target size of at least 24 by 24 pixels.
- The position label is real text (e.g. "2 of 5") that mirrors the live region, and its dot states keep text and non-text contrast against the surrounding surface.
