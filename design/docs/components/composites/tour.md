# Tour component

A guided multi-step product tour: a dimmed overlay with a spotlight ring around the target element and a step card with title, body, progress dots, and Skip, Prev, and Next actions. The Pencil documentation frame is `Tour component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A dimmed overlay reveals the product while a spotlight ring highlights the current target. The step card holds a title, body, progress dots, and Skip, Prev, and Next actions. The default example is a first-run tour of the Guiar sidebar navigation.

- The overlay is a `neutral-950` scrim at 55% opacity.
- The spotlight ring is a 2px `primary-500` outline with a soft glow, rounded with `radius-md`.
- The step card sits on `theme-surface` with `radius-lg`, a `theme-border` stroke, and a soft shadow. It contains a 14px/700 title, 13px body at 1.5 line-height, progress dots, and an actions row: Skip on the left, Prev and Next on the right.
- The active progress dot is a 20x8 `primary-600` pill; inactive dots are 8x8 `neutral-300` circles.
- Next is the primary Button (`color="primary"`); Prev is an outline accent Button (`outline` variant, `color="accent"`, `accent-600` border and label); Skip is a quiet text action.

## Component variants

Variants are grouped into placement, state, and size.

### Placement

- **top** (default) — step card above the spotlight ring.
- **bottom** — step card below the spotlight ring.
- **left** — step card to the left of the spotlight ring.
- **right** — step card to the right of the spotlight ring.

### State

- **first step** — step 1 of 4; Prev is hidden; Next advances.
- **middle step** — step 2 of 4; Prev returns and Next advances.
- **last step** — step 4 of 4; the advance CTA label is `Concluir` and finishes the tour.

### Size

- **default** — card capped at `min(320px, calc(100vw - 32px))` for full step copy.
- **sm** — card capped at `min(240px, calc(100vw - 32px))` for short steps in dense layouts. The size token is never a bare `s`.

## Component properties documentation

Tour is a guided overlay composed of a dim layer, a spotlight ring, and a step card. Configure it through the ordered steps, the current index, placement, size, and the action labels.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `steps` | array of step objects | required | Ordered tour steps, each with a target, title, and body. |
| `currentStep` | number (index) | 0 | Index of the active step; drives the dots and CTA label. |
| `placement` | top \| bottom \| left \| right | top | Where the step card sits relative to the spotlight ring. |
| `size` | default \| sm | default | Card width: 320px, or 240px for short steps. Never a bare `s`. |
| `ctaLabel` | string | Next | Label of the advance action; the last step defaults to Concluir. |
| `showProgress` | boolean | true | Shows the progress dots row in the step card. |
| `open` | boolean | false | Whether the tour overlay is visible. |
| `onFinish \| onSkip` | function | - | Callbacks when the tour completes or the user exits early. |

## Component motion documentation

Advancing a step is a calm handoff: the spotlight and card crossfade together while the card slides a short distance into place. The page behind the overlay never animates.

- Crossfade: the spotlight ring and step card crossfade between steps over `motion-normal` (200ms) with `ease-standard`; the dim overlay stays constant.
- Slide: the incoming card slides 8px from its placement side as it fades in; the outgoing card fades without moving.
- Spotlight: the ring moves to the next target over `motion-normal` (200ms); it never scales, flashes, or rotates.
- Open and close: the whole overlay fades in and out over `motion-slow` (300ms); focus moves before the fade completes.
- Reduced motion: with `prefers-reduced-motion` only opacity changes remain; slide and ring movement are replaced by an immediate state change.

## Component a11y documentation

Tour is a modal surface: it takes focus, keeps it, and announces every step. Exiting is always possible with Escape or Skip, and focus returns to where the tour started.

- The step card is exposed as a dialog with `role="dialog"` and `aria-modal="true"`, named by the step title.
- Focus moves into the card on open and is trapped inside it until the tour exits; the dimmed background is inert and `aria-hidden`.
- Escape and the Skip action both exit the tour and restore focus to the element that launched it.
- A polite live region announces each step change (title and body) without moving focus.
- Progress dots expose `aria-current="step"` on the active dot and a text alternative such as "Step 2 of 4"; dots are not the only progress signal.
- The spotlight ring carries an accessible name describing the highlighted target element.
- Prev, Next, Skip, and the final Concluir action are real buttons with visible focus (`primary-500`) and adequate touch targets.
- State is never color-only: the active dot is wider than inactive dots, and the last step changes the CTA label.
