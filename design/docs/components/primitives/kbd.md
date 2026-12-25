# Kbd component

An inline keycap that names a keyboard key or shortcut. Raised keycaps, flat or outline appearances, and shortcut sequences joined by separators. The Pencil documentation frame is `Kbd component` in `pencil/components.lib.pen`.

## Default component

A keycap: `radius-sm`, `2px 6px` padding, a 1px `theme-border`, a `theme-surface` fill, and a soft shadow so it reads as raised. The label is 12px semibold `theme-text-secondary`; an icon slot covers modifier keys such as Command.

## Component variants

Variants are grouped into type, appearance, size, state, and composition.

### Type

- **key** (default) — a single key or modifier.
- **combo** — keys joined by a `+` separator in reading order.

### Appearance

- **caps** (default) — raised keycap (surface, border, shadow).
- **flat** — quiet `theme-surface-muted` fill, no border.
- **outline** — border only, transparent fill.

### Size

Sizes scale the keycap padding, label, and icon. Keep the label at least 11px for legibility.

- **sm** — `1px 5px` padding, 11px label, 12px icon.
- **default** — `2px 6px` padding, 12px label, 14px icon.
- **lg** — `4px 10px` padding, 14px label, 16px icon.

### State

Kbd is static. Pressed reflects a key that is currently down; disabled marks a shortcut that is unavailable.

- **default** — raised keycap.
- **pressed** — muted fill with the shadow removed.
- **disabled** — transparent fill with a subtle border and `neutral-400` text.

### Composition

Shortcuts read left to right. Use `+` between simultaneous keys and a space (no separator) for a sequence of keys pressed in turn.

- **Cmd + ⏎** — Advance stage.
- **Cmd + Shift + P** — Command palette.
- **Esc** — Close.
- **↑ ↑ ↓ ↓** — a key sequence.

## Component properties documentation

Kbd renders the semantic `<kbd>` element. It is not interactive: it labels an input, it is not a button.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | key \| combo | key | A single key, or a shortcut sequence. |
| `appearance` | caps \| flat \| outline | caps | Raised keycap, quiet flat, or border only. |
| `size` | sm \| default \| lg | default | Padding, label, and icon scale. |
| `children` | string | - | Key text such as K, Ctrl, Enter, or Esc. |
| `icon` | icon name | none | Icon for modifier keys (for example Command). Needs an accessible name. |
| `separator` | string | + | Text between keys in a combo. |
| `pressed` | boolean | false | Reflects a key that is currently held. |
| `disabled` | boolean | false | Marks a shortcut that is unavailable. |
| `as` | kbd \| span | kbd | Use `span` only when nesting inside an existing `kbd`. |

## Component motion documentation

Kbd is static. It reports a physical key; it should not draw attention.

- There is no animation in the default state.
- If a pressed keycap is shown, the shadow settles over `motion-fast` (120ms) with `ease-standard`; no bounce or scale.
- Do not pulse or highlight a keycap to invite a shortcut; put the shortcut next to the action it triggers.
- Reduced motion: nothing changes; the keycap is already static.

## Component a11y documentation

Kbd names a keyboard key; use the semantic element and make every key readable.

- Use the semantic `<kbd>` element so assistive technology announces it as keyboard input, not prose.
- An icon-only keycap (for example the Command mark) needs an accessible name such as `aria-label="Command"`; a screen reader cannot read the icon.
- Announce a shortcut as one unit, in reading order (for example "Command K"), not as separate keys.
- Pair the Kbd with the action it triggers in the same accessible context (for example inside a menu item's description).
- Do not make Kbd interactive; it is a label, not a button.
- Verify contrast of the key label and icon against the keycap surface.
- Keep the label short: one to three characters or a short word.