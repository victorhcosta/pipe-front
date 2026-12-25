# Banner Component

A promotional banner that pairs an image with a headline, a short body, and an optional call to action, used for announcements, feature promotion, upsell, and invitations.

## Default Component

The default layout pairs left-aligned content with a 360px image region on the right, inside a surface card with an md radius, a 1px subtle border, and a soft shadow. Content stacks an optional eyebrow, a 20px headline, a short body, and one primary CTA. The image is cover-framed to the banner radius and never carries text. The banner is fluid with `height: fit_content` and a 220px minimum; its shadow uses `$elevation-1`.

## Variants

### Layout

Layout controls image position and background treatment. Mutually exclusive layouts are never combined in one sample.

| Layout | Description |
|--------|-------------|
| image-right | Content left, image right (default) |
| image-left | Image left, content right |
| image-background | Content overlaid on full-bleed image with scrim |

### Size

Size scales padding, image width, and typography.

| Size | Padding | Image Width | Headline | Use Case |
|------|---------|-------------|----------|----------|
| sm | 16px | 120px | 16px | Compact for inline placement |
| md | 24px | 180px | 20px | Default for feature sections |
| lg | 32px | 240px | 24px | Hero sections and landing pages |

### State

State adds or removes the CTA, dismiss action, or the image entirely.

| State | Description |
|-------|-------------|
| default | Headline, body, and primary CTA with image |
| with-cta | Emphasized dual-action layout (primary + secondary) |
| dismissible | Close button in top-right corner; requires onDismiss handler |
| compact | Content-only for tight spaces; no image |

## Component Properties

| Property | Values | Default | Description |
|----------|--------|---------|-------------|
| layout | `image-right` \| `image-left` \| `image-background` | `image-right` | Image position relative to content. `image-background` overlays content on a full-bleed image with a scrim. |
| size | `sm` \| `md` \| `lg` | `md` | Scales padding, image width, and typography. sm=compact, md=default, lg=hero. |
| state | `default` \| `with-cta` \| `dismissible` \| `compact` | `default` | default=single CTA; with-cta=dual actions; dismissible=close button; compact=no image. |
| headline | string | — | Required. The main headline text (20px md, 16px sm, 24px lg). |
| body | string | — | Optional. Short supporting text below the headline. |
| eyebrow | string | — | Optional. Small label above the headline for categorization. |
| cta | `{ label: string; variant?: 'primary' \| 'outline'; onClick: fn }` | — | Optional primary call-to-action button. `with-cta` state adds a secondary action. |
| image | `{ src: string; alt: string }` \| `null` | placeholder | Image source and alt text. Set to `null` for compact state. Decorative images use `alt=""`. |
| dismissible | boolean | `false` | Shows a close button in the top-right. Requires `onDismiss` handler. |
| onDismiss | `() => void` | — | Callback fired when the dismiss button is activated. |
| cornerRadius | `$radius-md` (8px) | `$radius-md` | Applied to the banner container and the image region. |
| border | `1px $theme-border-subtle` | `1px $theme-border-subtle` | Inner stroke on the banner surface. |

## Motion

Banner enters with a fade-in. The image region has a subtle zoom on hover. Dismissal animates out with a fade. All motion respects `prefers-reduced-motion`.

- **Entry**: banner fades in over 150 ms (ease-standard) from opacity 0 to 1.
- **Image hover**: image region scales from 1.0 to 1.04 over 400 ms (ease-standard) on hover; returns on mouse leave.
- **Dismiss**: banner fades out over 150 ms (ease-standard) and collapses height; dismissal is announced to assistive technology.
- **Reduced motion**: when `prefers-reduced-motion` is set, the image zoom is disabled and all transitions become immediate opacity changes (0 ms).
- **Focus**: CTA and dismiss button receive a 2px `primary-500` focus ring with 2px offset on keyboard focus (120 ms).

## Accessibility

Banner is a content region, not a landmark. The image must have meaningful alt text when informative, or `aria-hidden` when decorative. The scrim on `image-background` must meet 4.5:1 contrast. Dismiss button needs an accessible label. Focus order follows visual layout.

- **Image alt text**: provide a descriptive alt when the image conveys information (e.g., "Illustration of career milestone tracking"); use `alt=""` and `aria-hidden="true"` when purely decorative.
- **Scrim contrast**: the overlay scrim on `image-background` layout must maintain 4.5:1 contrast against the image for all text; test with the darkest and lightest image regions.
- **Dismiss button**: the close button must have an accessible name (`aria-label="Dismiss announcement"` or similar) and be keyboard-focusable with a visible focus ring.
- **Focus order**: tab order follows visual layout — content (headline, body, CTA) then image region, then dismiss button if present.
- **Heading structure**: the headline should use an appropriate heading level (h2–h4) based on page context; do not skip levels.
- **Live region**: when a dismissible banner auto-dismisses or updates, announce changes via `aria-live="polite"` on the banner container.
- **Keyboard dismissal**: pressing Escape dismisses the banner when dismissible; focus returns to the trigger or the next logical element.
- **Color alone**: never convey state (e.g., urgency) through the eyebrow color alone; always pair with text or icon.
- **Touch target**: CTA and dismiss button meet 44×44 px minimum touch target; the entire banner is not interactive.