# Command Palette component

A full-screen command surface: one search input over grouped results, driven entirely from the keyboard. It is the fastest path to any action or destination and opens on a global hotkey. The Pencil documentation frame is `Command Palette component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A dimmed scrim over the page with a centered 560px panel on `theme-surface` (`radius-lg`): a search input row with a search icon and an Escape hint, grouped results (Navigation, Actions) with leading icons, right-aligned `Kbd` shortcuts, the active row highlighted with `primary-50`, and a footer key-legend row. It opens on `⌘K` / `Ctrl+K`.

## Component variants

State and content are independent axes.

### State

- **results** (default) — the query matches items and the first result is active.
- **no matches** — the query matches nothing; the empty message suggests a next step.
- **loading** — results are being fetched; the list shows Skeleton rows.

### Content

- **grouped** (default) — results sit under labels such as Navigation and Actions.
- **flat** — a single list without group labels, for short result sets.
- **with recents** — a Recent section leads the groups on an empty query.

## Component properties documentation

Command Palette is a modal dialog around a combobox of results. Open state, query, and result groups are controlled through the documented properties.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `open` | boolean | false | Whether the palette is shown. |
| `query` | string | `""` | Current search query. |
| `groups` | Group[] | required | Grouped results: label and items with icon, label, and shortcut. |
| `placeholder` | string | `Type a command or search` | Input hint shown on an empty query. |
| `emptyMessage` | string | `No results` | Message shown when the query matches nothing. |
| `loading` | boolean | false | Swaps the results for Skeleton rows. |
| `hotkey` | string | `⌘K / Ctrl+K` | Global shortcut, shown in the input hint. |
| `closeOnSelect` | boolean | true | Closes after the active item activates. |
| `onSelect` | handler | - | Fires with the activated item key. |

## Component motion documentation

The palette is the only moving layer; the page underneath stays still.

- Open: the scrim fades to its dimmed opacity and the panel fades in and shifts 8px down over `motion-fast` (150ms) with `ease-standard`.
- Close: the panel and scrim fade out over `motion-fast` (120ms); the page underneath does not move.
- Active row: the highlight background transitions over `motion-fast` (120ms); the list never re-animates while filtering.
- Reduced motion: with `prefers-reduced-motion` open and close are instant and the scrim appears at full dim without a fade.

## Component a11y documentation

A command palette is a modal dialog with combobox semantics; the keyboard is the primary input.

- The panel is a dialog: `role="dialog"` with `aria-modal="true"` and an accessible name such as "Command palette"; focus moves to the input on open.
- The input is a combobox (`role="combobox"`, `aria-controls`, `aria-activedescendant`) over a `role="listbox"` of result rows; focus stays in the input.
- Arrow Down and Arrow Up move the active row; Enter activates; Escape closes and returns focus to the previously focused element.
- Group labels are presentational for the list, but every row keeps a full accessible name.
- Shortcut hints are `aria-hidden` decoration; the item label alone is the accessible name.
- The page behind is inert while the palette is open; the scrim is not interactive, and clicking it closes the palette.
- The result count is announced politely through a visually hidden live region, such as "5 results".
- Focus uses the 2px `primary-500` ring on the input, and the active row is readable without relying on colour alone.
- Reduced motion is respected; the palette stays fully usable without animation.
