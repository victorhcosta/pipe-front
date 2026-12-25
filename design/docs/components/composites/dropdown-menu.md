# Dropdown Menu component

A menu of actions anchored to a trigger control. It opens on click or keyboard activation, stays out of the reading flow, and closes on selection, outside click, or Escape. The Pencil documentation frame is `Dropdown Menu component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A `theme-surface` panel with `radius-md`, a 1px `theme-border` outline, and a soft shadow, opened from a primary Button trigger. The panel holds a section label, items with leading icons, one item with a `Kbd` shortcut hint, a separator, and a destructive item. Items are 36px tall with `motion-fast` hover feedback.

## Component variants

Trigger, item type, and state are independent axes: the trigger sets the anchor control, item types compose inside one panel, and state shows the open, hover, and disabled treatments.

### Trigger

- **button** (default) — a primary Button that reads as the action, such as "Actions".
- **ghost** — a ghost Button for secondary toolbars and table rows.
- **icon button** — a 32px icon-only trigger for compact rows; it still exposes a tooltip and an accessible name.

### Item

- **default** — a leading icon and the label; the whole row is the target.
- **with shortcut** — a right-aligned `Kbd` hint such as `⌘E`; the hint is decorative.
- **checkbox** — a leading check mark; toggles without closing the menu.
- **radio** — a leading dot; single choice within a group; the menu closes on select.
- **destructive** — a `danger-600` label for irreversible actions such as Delete application.
- **disabled** — a `neutral-400` label that is focusable as disabled, never actionable.

### State

- **closed** — only the trigger is visible.
- **open** — the panel is anchored under the trigger, aligned to the leading edge.
- **item hover / focus** — `theme-surface-muted` background; keyboard focus adds the 2px ring.
- **submenu open** — a nested panel opens after a short hover intent and the parent item shows its expanded state.

## Component properties documentation

Dropdown Menu is a Button trigger plus a `role="menu"` panel. Items, placement, and open state are controlled through the documented properties.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `trigger` | Button props + variant | button \| ghost \| icon | The anchor control; it receives `aria-haspopup` and `aria-expanded`. |
| `items` | MenuItem[] | required | Ordered items: label, icon, shortcut, disabled, destructive, checkbox, radio, onSelect. |
| `placement` | bottom-start \| bottom-end \| top-start \| top-end | bottom-start | Side and alignment of the panel relative to the trigger. |
| `open` | boolean | false | Controlled open state; uncontrolled toggling is the default. |
| `closeOnSelect` | boolean | true | Close after an item activates; checkbox items may opt out. |
| `label` | string | - | Accessible name for icon-only triggers. |

## Component motion documentation

The panel appears and disappears with one small motion; everything else is instant feedback.

- Open: the panel fades from 0 to 100% opacity and scales from 0.96 to 1 over `motion-fast` (120ms) with `ease-standard`; the trigger does not move.
- Close: the panel fades out over `motion-fast` (120ms) and focus returns to the trigger.
- Item feedback: hover and focus backgrounds transition over `motion-fast` (120ms); selection itself is instant.
- Submenu: nested panels fade in and shift 4px over `motion-fast` (120ms) after a 150ms hover intent.
- Reduced motion: with `prefers-reduced-motion` open and close become opacity-only with no scale, and submenus appear instantly.

## Component a11y documentation

A dropdown menu is a dialog-like popover with strict keyboard rules; it is not a list of links.

- The trigger is a real button with `aria-haspopup="menu"` and `aria-expanded`; activation toggles the panel and never navigates.
- The panel uses `role="menu"`; items use `role="menuitem"`, or `menuitemcheckbox` and `menuitemradio` for toggles; the first item receives focus on open.
- Arrow keys move between items and wrap; Home and End jump to the first and last items; typing a letter focuses the first matching item.
- Escape closes the panel and returns focus to the trigger; Tab closes the panel and moves on; an outside click closes without stealing focus.
- Shortcut hints are `aria-hidden` decoration; the action name alone is the accessible name.
- Destructive items state their outcome in the label, such as "Delete application", and keep the danger colour paired with that text.
- Disabled items remain in the accessibility tree as disabled and are skipped by arrow keys and clicks.
- Submenu triggers expose `aria-expanded` on the parent item and the nested menu stays in the accessibility tree.
- Focus uses the 2px `primary-500` ring and never relies on background colour alone.
