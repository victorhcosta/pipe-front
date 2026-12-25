# Avatar component

A compact representation of a person or entity: a photo, initials, or an icon fallback, with optional presence status and stacked groups. The Pencil documentation frame is `Avatar component` in `pencil/components.lib.pen`.

## Default component

A 40px circle (`radius-full`) with a `neutral-200` fallback fill, clipping its content. Initials use 14px semibold `neutral-700`; the icon fallback uses `neutral-500`. The image type fills the circle with a photo.

## Component variants

Variants are grouped into type, size, shape, status, and group.

### Type

- **image** — a photo fills the circle and is clipped to the shape.
- **initials** (default) — up to two initials; the fallback when there is no photo.
- **icon** — a generic person icon for unknown or non-person entities.

### Size

Sizes scale the circle, initials, and icon together.

- **xs** — 24px circle, 10px initials, 14px icon.
- **sm** — 32px circle, 12px initials, 16px icon.
- **default** — 40px circle, 14px initials, 20px icon.
- **lg** — 48px circle, 16px initials, 24px icon.
- **xl** — 64px circle, 22px initials, 32px icon.

### Shape

- **circle** (default) — for people.
- **rounded** — for orgs, teams, or product marks.

### Status

A presence dot sits at the bottom-right with a 2px `theme-surface` ring. Never rely on the dot color alone; pair it with a text label elsewhere.

- **online** — `success-500`.
- **offline** — `neutral-400`.
- **busy** — `danger-500`.
- **away** — `warning-500`.

### Group

Avatars overlap by about 40% and carry a `theme-background` ring so each stays readable. Overflow shows a `+N` bubble.

## Component properties documentation

Avatar is a visual stand-in for a person or entity. It always needs an accessible name; the image, initials, and icon are fallbacks for the same identity.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | image \| initials \| icon | initials | Which content fills the shape. |
| `size` | xs \| sm \| default \| lg \| xl | default | Circle, initials, and icon scale. |
| `shape` | circle \| rounded | circle | Circle for people; rounded for orgs or marks. |
| `src` | string | - | Image URL for the image type. |
| `alt` | string | - | Alt text for the image. Required for the image type. |
| `name` | string | - | Full name; used to derive initials and as the accessible name. |
| `initials` | string | - | Explicit initials (one or two letters) overriding derived ones. |
| `fallback` | image \| initials \| icon | initials | Shown while the image loads or when it fails. |
| `status` | online \| offline \| busy \| away \| none | none | Presence dot at the bottom-right. |
| `statusLabel` | string | - | Text alternative for the status (for example "Online"). |
| `onError` | function | - | Called when the image fails to load, switching to the fallback. |

## Component motion documentation

Avatar is mostly static; only loading and status can change.

- The image fades in over `motion-normal` (200ms) after loading; the fallback stays visible until then.
- A status change updates the dot color over `motion-fast` (120ms) with `ease-standard`; do not pulse it.
- Stacked groups do not animate on hover; the layout is fixed.
- Resizing the avatar animates its size over `motion-normal` only when it is part of an intentional transition.
- Reduced motion: the image still fades, but no scale or movement is used.

## Component a11y documentation

Avatar always represents a named entity; the visual is only one of three fallbacks for that identity.

- Give the avatar an accessible name from the person's name; connect it with `aria-label` or surrounding text.
- For the image type, set `alt` to the person's name, or `alt=""` when an adjacent text label already names them.
- Initials alone are ambiguous; expose the full name through the accessible name or a visually hidden text.
- The icon fallback is decorative and carries no name; the accessible name still comes from context.
- A status dot must not be the only signal; pair it with a text label or give the avatar an `aria-label` such as "Online".
- In a group, announce the count (for example "3 members") and label each avatar with its person's name; mark the `+N` bubble as text.
- Verify contrast of the initials text against the fallback background.
- Decorative avatars (for example in a dense comment list where the name is adjacent) may be `aria-hidden`.