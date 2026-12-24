# Toggle theme button component

A control that switches the interface between light and dark mode, with a clear current-state affordance. It previews the theme it will switch to and is a button (or a radio group when segmented), never a switch.

## Default component

An icon-only button that previews the theme it will switch to. The default shows a moon with the accessible name `Switch to dark`, 40px tall, `$radius-md`, a `$theme-surface` fill, and a 1px `$theme-border` border. It uses `$font-interface` for any visible label and lucide icons.

In the app-header preview the control sits at the end of the header, after the brand and navigation, so the current theme is always reachable.

## Component variants

Type sets the presentation: icon-only, icon with a visible label, or a segmented radio group of light, system, and dark. State covers the resolved selection plus hover, focus, and disabled. Size sets the control height. Every variant cell is labelled with a caption.

### Type

- `icon-only` — 40px square button, moon icon alone, accessible name `Switch to dark`.
- `icon + label` — the same button with the visible label `Switch to dark` next to the icon.
- `segmented` — a radio group of `Light`, `System`, and `Dark`; the selected option uses a `$theme-surface` pill with a `$theme-border-subtle` border, unselected options are transparent on the `$theme-surface-muted` track.

### State

- `light selected` — segmented control with the sun option selected.
- `system selected` — segmented control with the monitor option selected (default when following the OS).
- `dark selected` — segmented control with the moon option selected.
- `hover` — surface shifts to `$theme-surface-muted`.
- `focus` — a 2px `$theme-focus` ring with a 2px offset, always visible.
- `disabled` — 50% opacity with `$theme-surface-muted` fill; `aria-disabled` and readable text are preserved.

### Size

- `sm` — 32px control with a 16px icon and `$radius-sm`.
- `default` — 40px control with a 20px icon and `$radius-md`.

## Component properties documentation

The control changes the whole interface theme. It is a button with an accessible name and `aria-pressed`, or a radio group when segmented. It is never a switch.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| type | icon-only, icon + label, segmented | icon-only | Presentation. icon-only hides the label; segmented is a radio group, not a switch. |
| state | light selected, system selected, dark selected, hover, focus, disabled | system selected | Resolved theme and interaction state. Follows the OS until the user chooses. |
| size | sm, default | default | Control height and icon size: 32/16 and 40/20. |
| icon | sun, moon, monitor | moon | Glyph for the current or next theme; swaps to sun when dark is active. |
| accessibleName | string | Switch to dark | Names the button and describes the next theme. |
| aria-pressed | true, false | false | true only while dark is active for the binary button; the segmented variant uses role=radio instead. |
| groupLabel | string | Theme | Accessible name for the segmented radio group. |
| disabled | true, false | false | Removes interaction and sets aria-disabled; the label stays readable. |

## Component motion documentation

A quiet switch: the glyph crossfades and the selected pill settles. Nothing on the page reflows.

- State change: crossfade the sun and moon over `motion-normal` (200ms) with `ease-standard`; never move the size or position.
- Hover and press: shift the surface and border over `motion-fast` (120ms) with `ease-standard`.
- Focus: show the `$theme-focus` ring immediately with no transition so it is always visible.
- Segmented selection: settle the selected pill over `motion-normal` (200ms); the page does not reflow.
- Reduced motion: swap the glyph immediately and use opacity-only changes; never animate essential text.
- Theme switch: apply the new theme without animating colors in bulk; avoid flashing and keep contrast stable.

## Component a11y documentation

Semantics first: a button, not a switch. The segmented variant is a radio group. Every option needs a name.

- Use a native button with `type="button"`; it is not a switch or a checkbox.
- Give every button an accessible name such as `Switch to dark` or `Switch to light`.
- Expose `aria-pressed="true"` only while dark is active for the binary button, and keep the label describing the next state.
- Render the segmented variant as a `radiogroup` with three radio options, not three toggles.
- Provide an accessible group name such as `Theme` for the segmented control.
- Keep visible focus with a 2px `$theme-focus` ring and a 2px offset; never remove the outline.
- Communicate state with icon and text, not color alone; the caption repeats the selected theme.
- Respect `prefers-reduced-motion` by swapping the glyph without a crossfade.
- When disabled, use `aria-disabled` and keep a readable label and contrast; do not drop it from the accessibility tree.
- Keep the 40px default and 32px small controls at or above the 24px minimum target size, with at least 8px between controls.
- Localize the accessible name and allow it to expand; keep the visible label short and set the document `lang` attribute.
