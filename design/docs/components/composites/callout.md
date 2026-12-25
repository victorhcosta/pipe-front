# Callout Component

An inline contextual message placed inside content: a subtle semantic background, an icon, an optional title, and body text — persistent until dismissed, unlike a toast, and never page-width like a banner.

## Default Component

A content-level message on a subtle semantic background with a 1px semantic border, radius-md, 12x16px padding, an 18px Lucide icon, an optional bold title, and body text. It fills the content column, never the page width.

### Example: Goals Settings Panel

An info callout used inside a goals settings panel:

- **Background**: `info-100`
- **Border**: `info-200` (1px, inner)
- **Radius**: `radius-md` (8px)
- **Padding**: 12px vertical, 16px horizontal
- **Icon**: `info` (18px, `info-600`)
- **Title**: "Metas públicas aparecem no seu perfil" (14px, 700, `info-900`)
- **Body**: "Pessoas que visitam seu perfil podem ver estas metas. Você pode mudar isso quando quiser." (13px, 400, `info-800`)
- **Dismiss**: Optional, hidden by default

---

## Component Variants

Type sets the semantic meaning and colors. Size controls text scale and padding. State determines whether a title and dismiss button appear.

### Type

Four semantic variants, each using its respective color family for background, border, icon, and title.

| Variant | Background | Border | Icon | Title/Icon Color | Use Case |
|---------|------------|--------|------|------------------|----------|
| `info` | `info-100` | `info-200` | `info` | `info-600` | Neutral educational or contextual information |
| `success` | `success-100` | `success-200` | `circle-check` | `success-600` | Positive confirmation and completion |
| `warning` | `warning-100` | `warning-200` | `triangle-alert` | `warning-600` | Caution and attention |
| `danger` | `danger-100` | `danger-200` | `circle-alert` | `danger-600` | Destructive, invalid, or blocking states |

Each variant uses a subtle background (100-step), a 1px border (200-step), and the 600-step for icon and title color. Body text uses the theme's secondary text color.

### Size

| Size | Title | Body | Icon | Padding | Gap |
|------|-------|------|------|---------|-----|
| `default` | 14px, 700 | 13px, 400 | 18px | 12px × 16px | 12px |
| `sm` | 13px, 700 | 12px, 400 | 16px | 8px × 12px | 8px |

Default uses 14px title and 13px body with 12x16px padding. Small uses 13px title and 12px body with 8x12px padding.

### State

| State | Description |
|-------|-------------|
| `plain` | Icon + body only. No title, no dismiss button. |
| `with title` | Adds a bold heading above the body text. |
| `dismissible` | Adds a close button (16px `x` icon) that triggers `onDismiss` callback. |

Plain shows only icon and body. With title adds a bold heading. Dismissible adds a close button that removes the callout on click.

---

## Component Properties Documentation

Callout is an inline contextual message. It renders a semantic background, border, icon, optional title, body text, and an optional dismiss button. It does not manage its own dismissal logic; the parent controls visibility.

| Property | Values | Default | Description |
|----------|--------|---------|-------------|
| `type` | `"info" \| "success" \| "warning" \| "danger"` | `"info"` | Semantic variant. Determines background, border, icon, and title color. |
| `size` | `"default" \| "sm"` | `"default"` | Controls title/body font sizes, icon size, and internal padding. |
| `title` | `string` | `undefined` | Optional bold heading rendered above the body text. |
| `children` | `ReactNode` | required | Body content. Accepts text or inline elements. |
| `dismissible` | `boolean` | `false` | Shows a close button. On click, calls `onDismiss` if provided. |
| `onDismiss` | `() => void` | `undefined` | Callback fired when the dismiss button is clicked. Parent should hide the callout. |
| `role` | `"status" \| "alert" \| "region"` | `"status"` | ARIA role. Use `"alert"` for danger, `"status"` for others, `"region"` for persistent info. |

---

## Component Motion Documentation

Callout appears inline with a quick fade-in. Dismissal fades out. No layout shift of surrounding content. Respects reduced-motion by switching to opacity-only.

- **Enter**: fade-in 150ms ease-standard, no slide.
- **Dismiss**: fade-out 120ms ease-standard, no slide.
- **Reduced motion**: opacity-only 150ms enter, 120ms dismiss.
- **No auto-dismiss timer**: callout persists until user action or parent removes it.
- **Surrounding content** does not animate when callout appears or disappears.

Motion tokens used:
- `motion-fast` (120ms) for dismiss
- `motion-normal` (200ms) for enter (slightly slower at 150ms for gentler appearance)
- `ease-standard` (`cubic-bezier(0.2, 0, 0, 1)`) for both
- `prefers-reduced-motion`: replace fade with opacity-only transition

---

## Component Accessibility Documentation

Callout is an inline status region. The semantic type determines the ARIA role and live region behavior. Icon is decorative. Dismiss button must be keyboard accessible.

- **Role**: use `role="status"` for info/success/warning (polite live region), `role="alert"` for danger (assertive live region).
- **Icon is decorative**: apply `aria-hidden="true"` to the icon element.
- **Title and body** are announced by the live region when the callout appears.
- **Dismiss button**: native `<button>` with accessible label (e.g., "Dismiss warning"). Focus order follows DOM order.
- **Focus is not moved** to the callout on appear; it remains inline in content flow.
- **Color contrast**: semantic text/icon colors meet WCAG AA against their subtle backgrounds in both themes.
- **Dismissible callout**: on dismiss, focus returns to the trigger or next focusable element in reading order.
- **Reduced motion**: fade transitions become opacity-only; no layout animation.
- **No auto-dismiss**: callout persists until user action, preventing loss of announcements.

### Keyboard Behavior

| Key | Action |
|-----|--------|
| `Tab` | Moves focus to dismiss button (if present) in natural DOM order |
| `Enter` / `Space` | Activates dismiss button |
| `Escape` | Does not dismiss callout (unlike dialogs/toasts); callout is inline content |

### Screen Reader Behavior

- On mount: live region announces title + body (polite for status, assertive for alert)
- Icon is silent (`aria-hidden="true"`)
- Dismiss button announces "Dismiss [type] message" or similar descriptive label
- No focus trap or modal behavior

### Color Contrast Requirements

All semantic variants must meet WCAG 2.1 AA:
- Icon/title color (600-step) against background (100-step): ≥ 4.5:1
- Body text (theme-text-secondary) against background (100-step): ≥ 4.5:1
- Border (200-step) against background (100-step): ≥ 3:1 (non-text)
- Verified in both light and dark themes

---

## Implementation Notes

### Theme Support

All surfaces use theme-aware semantic aliases:
- Background: semantic-100 (stable across themes)
- Border: semantic-200 (stable across themes)
- Icon/title: semantic-600 (stable across themes)
- Body: `$theme-text-secondary`
- Dismiss icon: `$theme-text-secondary`

### Responsive Behavior

- Callout width: 100% of parent container (content column)
- No minimum width; wraps naturally
- On narrow viewports, stacks inline with surrounding content

### Composition

Callout is a Composite component (assembles primitives: Icon, Text, Button). It uses:
- `Icon` (Lucide) for type indicator and dismiss
- `Text` for title and body
- Native `<button>` for dismiss (when `dismissible`)

### Invalid Combinations

- `dismissible: true` without `onDismiss` — renders button but click is no-op (warn in development)
- `type: "danger"` with `role: "status"` — should use `role: "alert"` (enforced by component logic)
- `size: "sm"` with long title — title wraps, no truncation

---

## Related Components

- **Toast** (`KcU7f`): transient, page-level, auto-dismissing
- **Banner** (Pattern): page-width, persistent, often with actions
- **Tooltip** (`y8sM2`): hover/focus-triggered, non-interactive, no semantic variants
- **Dialog** (`hf8Ci`): modal, blocks interaction, requires explicit dismiss