# Language selector component

Manual PT / EN trigger for the shell: it announces the current locale and opens the language list in place. Selection is always explicit (BR-4) — the app never auto-detects the language at runtime.

> Pencil source: `pencil/flows/access-shell.pen` (component declared during GUI-17 while the app editor was locked to the flow file; it must be moved into `components.lib.pen`, Composites row, and this page updated together — same-change rule of `design/AGENTS.md`).

## Default component

A 220 × 40 trigger on `$theme-surface`: globe icon, the current locale value ("English") and a chevron affordance. The value is always visible — never an icon-only control. The accessible name of the trigger is "Language: English".

## Component variants

- **Open state**: the menu renders directly below the trigger as a list ("Português (BR)", "English"); the selected option keeps a check mark. Roving focus starts on the selected option.
- **Compact**: a 120 × 36 value-only trigger is reserved for the slim header and the mobile menu, where the full trigger does not fit.

## Component properties documentation

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `value` | `"PT"` \| `"EN"` | `"EN"` | Locale shown in the trigger; UI copy switches app-wide. |
| `options` | `PT` · `EN` | `PT, EN` | Manual options only; no silent auto-detection (BR-4). |
| `onOpenFocus` | boolean | `true` | Opening the menu moves focus to the selected option. |

## Component motion documentation

- The menu opens over `motion-fast` (150ms, ease-standard), scaling from 0.98 with an opacity fade.
- The trigger chevron rotates 180° over `motion-normal` (200ms) while the menu stays open.
- `prefers-reduced-motion`: the open/close scale is replaced by an opacity-only (or instant) toggle.

## Component a11y documentation

- The trigger is a button whose accessible name is the current locale ("Language: English"); the globe and chevron icons are decorative.
- The menu follows a listbox pattern: roving focus, Escape closes, focus returns to the trigger.
- Locale switches are announced in a polite ARIA live region after the value changes (BR-4).
- Contrast: value `$theme-text-primary` on `$theme-surface` (AA); focus ring `$theme-focus` 2px, offset 2px; hover/active states never rely on color alone.
