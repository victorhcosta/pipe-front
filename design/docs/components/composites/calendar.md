# Calendar component

A month grid for viewing and picking dates, with navigation and today and selected markers. The Pencil documentation frame is `Calendar component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A month grid with a month and year header, previous and next controls, a seven-column weekday row, and six week rows. The selected day uses `primary-600`, today uses a `primary-500` ring, in-range days use a `primary-50` tint, and unavailable days use muted text with a strike. No absolute positioning: the grid is built from flex rows.

## Component variants

Variants are grouped into type, state, and size. Range endpoints use `primary-600` and the days between use a `primary-50` tint, never a heavy fill.

### Type

- **Single date** (default) — one selected day.
- **Date range** — a start and end date shown as a tinted span between the two endpoints.

### State

- **Default** — an available day in the current month.
- **Today** — a `primary-500` ring around the day; sets `aria-current="date"`.
- **Selected** — a solid `primary-600` fill with `theme-on-primary` text.
- **In range** — a subtle `primary-50` tint between the range endpoints.
- **Outside month** — a leading or trailing day from an adjacent month, in secondary text.
- **Unavailable** — a disabled day in muted text with a strikethrough, so the state never relies on colour alone.

### Size

- **Default** — the standard day-cell size (the common case).
- **Compact** — a smaller day cell and tighter spacing for dense layouts.

## Component properties documentation

Calendar is a controlled or uncontrolled month grid. Selection is one date or a range; display is driven by a month value and bounded by minimum and maximum dates.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `selectionMode` | single \| range | single | Whether one date or a start and end date can be selected. |
| `value` | Date \| { start, end } \| null | null | The selected date or range when the calendar is controlled. |
| `defaultValue` | Date \| { start, end } \| null | null | The initial selection when the calendar is uncontrolled. |
| `month` | Date | current month | The month displayed; the header controls change it. |
| `weekStartsOn` | 0-6 | 0 | First day of the week, where 0 is Sunday. |
| `minDate / maxDate` | Date \| null | null | Bounds outside which dates cannot be selected. |
| `disabledDates` | (date) => boolean | undefined | Predicate that marks individual days unavailable. |
| `showOutsideDays` | boolean | true | Render leading and trailing days from adjacent months. |
| `size` | default \| compact | default | Day-cell density; compact reduces cell size and spacing. |

## Component motion documentation

The grid stays still: only day feedback and the month transition animate, and none of it is required to understand the date.

- Hover, focus, and press feedback on a day use `motion-fast` (120ms) with `ease-standard`: only the background tint changes, nothing moves or resizes.
- Changing month cross-fades the grid over `motion-normal` (200ms) while the month label updates immediately, so the header never lags the grid.
- Selecting a day transitions the selected fill over `motion-fast`; the cell size is fixed, so there is no layout shift.
- A range appears as one span: the tint and both endpoints settle together over `motion-normal`, not cell by cell.
- Focus moves immediately with no transition; the `primary-500` ring is never animated.
- With `prefers-reduced-motion`, replace the month cross-fade with an immediate swap or an opacity-only change, and keep day feedback instantaneous.

## Component a11y documentation

The day grid is a single composite widget with a roving tabindex. It must be fully operable by keyboard and announce its date context.

- The day grid uses `role="grid"`, each week is `role="row"`, and each day is `role="gridcell"`, labelled by the month heading.
- Arrow keys move day focus; Home and End jump to the start and end of the week; PageUp and PageDown change month.
- Enter, Space, or a pointer click selects the focused date.
- The selected date exposes `aria-selected="true"`; today exposes `aria-current="date"`.
- Unavailable days expose `aria-disabled="true"`, are skipped by arrow navigation, and carry a strikethrough so the state never relies on colour alone.
- The previous and next controls are buttons with accessible names; changing month announces the new month and year.
- Visible focus uses a 2px `primary-500` ring with a 2px offset, and the calendar is reachable and operable by keyboard alone.
- Month, weekday, and day text meet WCAG 2.1 AA contrast against their surfaces.
