# Loading component

A full-viewport blocking overlay for app-level waits, plus inline logo and spinner forms, always paired with a non-visual status announcement.

## Default component

The overlay sits on a `$scrim-strong` dimmed scrim that blocks the page: the inverted Guiar logo (`design/exports/logo/logo-icon-dark.png`) pulses softly at the center with an optional label below, rendered in `$neutral-50` (Tangy White) — the scrim is dark in both themes, so the overlay pair is fixed while inline and spinner forms keep themed colours for their surfaces. Inline and spinner forms cover smaller waits. The default example shows the scrim over a dashboard scene while a route resolver fetches data before navigation, with the `l` (64px) logo and the caption "Carregando...".

## Component variants

- **Type**: `overlay` (full-view scrim + centered logo), `inline` (small logo beside context text, e.g. "Carregando metas..."), `spinner` (compact 12-tick indicator, `scripts/spinner.js` style).
- **Size**: logo size only — `sm` 32px, `m` 48px, `l` 64px, `xl` 96px. The overlay default is `l`; inline uses `sm`.
- **State**: indeterminate by default. Add a label for context ("Carregando seu plano..."), or a determinate Progress bar when the wait has measurable steps.
- **Animation**: `pulse` (whole logo scales 1 → 1.06 → 1 over 1200ms ease-in-out, looping) or `bars-grow` (three bars grow from 0 with 200ms stagger, then star scales in over 400ms; holds 400ms, then loops; total cycle ~2400ms).

## Component properties documentation

Loading is a status surface, not an interactive control. Configure form, size, label, and determinate progress through the documented properties; behavior properties cover blocking and announcements.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `overlay` \| `inline` \| `spinner` | `overlay` | Form of the indicator. Overlay covers the view on a scrim; inline sits inside a section; spinner is a compact 12-tick indicator. |
| `size` | `sm` \| `m` \| `l` \| `xl` | `m` | Logo size: 32, 48, 64, or 96px. Overlay typically uses `l`. |
| `label` | string | `Carregando...` | Context text under the logo, announcing what is loading. Required for the a11y announcement. |
| `showLabel` | boolean | `true` | Hides the visible label; keep the live-region text regardless. |
| `progress` | 0–100 \| indeterminate | indeterminate | Determinate value renders a Progress bar under the logo. |
| `blocking` | boolean | `true` | When true (overlay only) the scrim blocks pointer, keyboard, and focus behind it. |

## Component motion documentation

Motion is gentle and continuous while the wait lasts. Nothing else on the page moves.

- Scrim fades from 0 to 100% opacity over motion-fast (150ms, ease-standard) when the overlay appears.
- Pulse variant: whole logo scales 1 → 1.06 → 1 over 1200ms ease-in-out, looping infinitely while the wait lasts.
- Bars grow variant: three bars grow from height 0 to full with 200ms stagger (bar1, bar2, bar3), then star scales in with opacity over 400ms; holds 400ms, then loops. Total cycle ~2400ms.
- Spinner ticks rotate at a constant 1s per revolution with no size change.
- Progress changes animate over motion-normal (200ms) with ease-standard.
- `prefers-reduced-motion`: remove pulse scaling and bar growth/star reveal; show static logo at full size with opacity-only scrim fade (150ms).

The Code on Canvas sources are `pencil/scripts/loading-logo-pulse.glsl` (pulse), `pencil/scripts/loading-bars-grow.glsl` (bars grow), and `pencil/scripts/loading-spinner.glsl` (spinner); each animates through the `@time` uniform, while `pencil/scripts/spinner.js` remains the static radial-tick fallback.

## Component a11y documentation

Loading communicates a wait that can be long. It must be announced without vision and must never trap or strand focus.

- Overlay exposes `role="status"` with `aria-live="polite"`; the visible label doubles as the announcement text.
- The view under the overlay sets `aria-busy="true"` and removes it when loading completes.
- The scrim blocks pointer input and removes underlying content from the keyboard and focus order while visible.
- When loading finishes, focus returns to the element that triggered the navigation, or to the new page heading.
- Never communicate progress by motion or color alone; determinate states include a text or Progress legend.
- Contrast: the overlay label uses `$neutral-50` on `$scrim-strong` (≈8:1 in both themes); the overlay logo uses the inverted `logo-icon-dark.png` asset so its marks stay visible on the dimmed page.
- Keep the indicator visible until content is ready; avoid flashing the overlay for sub-100ms waits.
