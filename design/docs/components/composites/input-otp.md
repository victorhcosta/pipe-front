# Input OTP Component

One-time code entry with N separate digit cells, auto-advance focus, and masked input support.

---

## Default Component

A 6-digit code entry with auto-advance focus. Each cell is a focused input that moves to the next on digit entry. A resend link appears below with a 30-second countdown.

### Visual Reference

The default component shows a reusable Input OTP with 6 cells (48×56px each), 8px gap, focused ring on the first cell, and a preview scene with a resend link.

---

## Component Variants

Length sets the number of digit cells. Size changes cell dimensions. State covers default, error, disabled, auto-focus, and masked modes. Mutually exclusive variants are shown separately.

### Length

**4 digits** — 4 cells for shorter codes (e.g., PIN).

**6 digits (default)** — 6 cells for standard authentication codes.

### Size

**Default (48×56px)** — Standard cell size for desktop and mobile.

**Small (40×44px)** — Compact cell size for dense layouts.

### State

**Default (focused first cell)** — First cell shows primary-500 focus ring; others show neutral border.

**Error (danger border + message)** — All cells show danger-600 border (2px); an error message with alert icon appears below.

**Disabled (muted surface)** — All cells use muted surface fill, subtle border, and secondary text; removed from tab order.

**Auto-focus next (cell 4 focused)** — Demonstrates programmatic focus on cell 4 after three digits entered.

**Masked (shows • instead of digits)** — All cells display • (bullet) instead of the entered digit; focus ring on first cell.

---

## Component Properties Documentation

Input OTP is a composite of N input cells that behave as a single code entry field. Each cell is a native input; the group manages focus movement, validation, and masking. Configure length, size, and behavior through the properties below.

| Property | Values | Default | Description |
|----------|--------|---------|-------------|
| length | 4 \| 6 | 6 | Number of digit cells in the code entry. |
| size | default \| sm | default | Cell dimensions. Default is 48×56px, small is 40×44px. |
| masked | true \| false | false | When true, shows • instead of the entered digit. |
| autoFocus | true \| false | true | Automatically move focus to the next cell on digit entry. |
| disabled | true \| false | false | Disables all cells; muted surface and subtle border. |
| error | true \| false | false | Shows danger border on all cells and an error message below. |
| ariaLabel | string | "Código de verificação" | Accessible name for the group (role=group). |
| cellAriaLabel | string | "Digit {index} of {length}" | Pattern for each cell's aria-label; {index} and {length} are replaced. |
| onComplete | function(code: string) => void | undefined | Callback fired when all cells are filled with valid digits. |
| onChange | function(code: string, index: number) => void | undefined | Callback fired on each digit change with the partial code and cell index. |

---

## Component Motion Documentation

Motion is minimal and purposeful: focus ring appears quickly, error state shakes briefly, and auto-advance is instant. Reduced motion replaces movement with color changes only.

- **Focus ring:** appears on the active cell over motion-fast (120ms) with ease-standard, 2px primary-500 ring with 2px offset.
- **Auto-advance:** focus moves to the next cell instantly on valid digit entry; no animation on the focus movement itself.
- **Error shake:** on validation failure, the entire group translates ±4px on X over motion-normal (200ms) with ease-standard, then settles.
- **Error color:** danger-600 border appears immediately on all cells simultaneously with the shake animation.
- **Masked reveal:** when masked toggles, digits fade to/from • over motion-fast (120ms) with ease-standard.
- **Reduced motion:** with prefers-reduced-motion, focus ring appears instantly (no transition), error shake is replaced by an immediate danger-600 border color change, and masked toggle is instant.

---

## Component A11y Documentation

Input OTP is a group of native inputs. Each cell must have an accessible name, the group must be labeled, errors must be announced, and focus management must be predictable. Color alone never conveys state.

- **Group role:** the container has role="group" with aria-label="Código de verificação" (or custom ariaLabel) so screen readers announce it as a single code entry field.
- **Cell labels:** each input has aria-label="Digit {index} of {length}" (e.g., "Digit 1 of 6") so users know position and total count.
- **Auto-focus:** focus moves programmatically to the next cell on digit entry; the movement is not announced as a new context, only the new cell's label is read.
- **Backspace handling:** on empty cell, Backspace moves focus to the previous cell; focus order remains logical and predictable.
- **Error state:** when error=true, the group receives aria-invalid="true" and aria-describedby points to the error message element; the error message uses role="alert" or live region.
- **Error announcement:** the error message is announced immediately when it appears; color (danger-600 border) is never the only indicator of invalid state.
- **Disabled state:** when disabled=true, all cells have disabled attribute and aria-disabled="true"; the group is removed from the tab order.
- **Masked input:** when masked=true, the input type remains "text" (not "password") so screen readers can announce the • character; the actual value is conveyed via aria-describedby or a visually hidden live region.
- **Keyboard:** ArrowLeft/ArrowRight move between cells; Home/End jump to first/last; Paste fills cells sequentially from clipboard; all standard input behaviors preserved.
- **Focus ring:** visible focus uses 2px primary-500 ring with 2px offset, meeting WCAG 2.1 AA non-text contrast (3:1) against adjacent surfaces.
- **Reduced motion:** with prefers-reduced-motion, error shake is disabled; only the danger-600 border color change signals the error state.