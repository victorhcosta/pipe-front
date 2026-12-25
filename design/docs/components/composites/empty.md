# Empty Component

Empty state placeholder shown when a list, search, or section has no content — illustration, title, description, and optional CTA.

## Default component

An empty state with an illustration, a heading, a description, and a primary CTA. The illustration is decorative (aria-hidden), the title uses a heading role, and the CTA is a real button. The md size is shown here with a document-with-check illustration and "Comece se candidatando a vagas" as the action. The region uses `$space-12` (48px) padding with a `$space-6` (24px) gap to the CTA; internally the illustration sits `$space-3` (12px) above the title and the title `$space-2` (8px) above the description.

### Reusable component: Empty

A composite frame containing:

- **Illustration** — Lucide icon (default: `file-check`), 64×64px, `theme-text-secondary`, `aria-hidden="true"`
- **Title** — Heading text, 18px, 700 weight, `theme-text-primary`, centered
- **Description** — Supporting text, 14px, 400 weight, `theme-text-secondary`, centered, wraps at container width
- **CTA** — Button ref (primary variant), label "Comece se candidatando a vagas"

### Preview

Scene: 760×400px surface with subtle border, containing the Empty instance centered.

## Component variants

Size controls illustration scale and text size. State controls whether a CTA is shown and how many actions appear. Compact removes the illustration for inline use.

### Size

| Variant | Illustration | Title | Description |
|---------|--------------|-------|-------------|
| **sm** | 40×40px | 14px, 700 | 12px |
| **md** (default) | 64×64px | 18px, 700 | 14px |
| **lg** | 96×96px | 24px, 700 | 16px |

Each size scales the illustration and typography proportionally. Use `sm` for inline or card empties, `md` for page sections, `lg` for full-page empty states.

### State

| Variant | Illustration | Title | Description | Actions |
|---------|--------------|-------|-------------|---------|
| **default** | Yes | Yes | Yes | None |
| **with-action** | Yes | Yes | Yes | Primary CTA (Button, primary) |
| **with-secondary-action** | Yes | Yes | Yes | Primary CTA + Secondary CTA (Button, outline) |
| **compact** | No | Yes | Yes | Optional (inline) |

**default** — Pure informational empty state (e.g., "Nenhuma mensagem").

**with-action** — Single primary action to resolve the empty state (e.g., "Explorar vagas").

**with-secondary-action** — Primary action plus a secondary alternative (e.g., "Criar filtro" + "Busca rápida").

**compact** — No illustration, reduced padding, for inline use in tables, cards, or dropdowns (e.g., "Sem resultados para 'React'").

## Component properties documentation

Empty is a composite that renders an illustration, a heading, a description, and an optional action group. It has no internal state; the parent decides which variant to show based on context.

| Property | Values | Default | Description |
|----------|--------|---------|-------------|
| `size` | `sm` \| `md` \| `lg` | `md` | Controls illustration dimensions and text scale. sm=40px/14px, md=64px/18px, lg=96px/24px. |
| `state` | `default` \| `with-action` \| `with-secondary-action` \| `compact` | `default` | Determines CTA presence and layout. default: no CTA. with-action: one primary button. with-secondary-action: primary + secondary buttons. compact: no illustration, text only. |
| `illustration` | Lucide icon name (string) | `inbox` | Decorative icon shown above the title. Set aria-hidden. Use semantic icons: inbox, file-check, filter, search-x, etc. |
| `title` | string | — | Heading text. Rendered as a heading (h2/h3) for screen readers. Required. |
| `description` | string | — | Supporting text below the title. Wraps at container width. Optional but recommended. |
| `primaryAction` | `{ label: string; onClick: () => void }` \| `null` | `null` | Primary CTA button. When provided, renders a Button (primary variant). Label is required. |
| `secondaryAction` | `{ label: string; onClick: () => void }` \| `null` | `null` | Secondary CTA button. Only renders when primaryAction is also set. Renders as outline Button. |
| `headingLevel` | `2` \| `3` | `2` | HTML heading level for the title. Use 2 for page-level empties, 3 for section-level. |

## Component motion documentation

Empty states appear in place of content, so their entrance is a quiet fade. The illustration may float subtly to draw attention without being distracting. Reduced motion removes all movement.

- **Entrance** — Fade-in 200ms ease-standard. No slide or scale — the empty state simply appears in the space where content would be.
- **Illustration float (optional)** — Subtle vertical float 3000ms loop, 4px amplitude, ease-in-out. Pauses on hover. Only applies when illustration is present.
- **CTA appearance** — Buttons follow standard Button motion: hover 120ms, press 120ms, focus ring 200ms. No staggered delay.
- **Content replacement** — When an empty state is replaced by actual content, cross-fade 200ms. The empty state fades out as content fades in.
- **Reduced motion** — All animations disabled. Entrance is immediate opacity change. Float loop is static. Cross-fade becomes instant swap.

## Component a11y documentation

Empty states are informational placeholders. They must not trap focus or interrupt flow. The illustration is decorative, the title is a heading, and any CTA is a real button with standard keyboard behavior.

- **Illustration is decorative** — The icon uses `aria-hidden="true"` and is never announced. It provides visual context only. Do not put meaningful information solely in the illustration.
- **Title is a heading** — Render the title as `<h2>` (page-level) or `<h3>` (section-level) per the `headingLevel` prop. Screen reader users navigate by headings to find empty states.
- **Description associates with heading** — The description follows the heading in DOM order. No `aria-describedby` needed when structure is correct. Keep descriptions concise and actionable.
- **CTA is a real button** — Primary and secondary actions use the Button component (native `<button>`). They receive standard focus styles (primary-500 ring) and keyboard activation (Enter/Space). Never use `<a>` for actions.
- **Focus order is logical** — Tab order: heading → description → primary CTA → secondary CTA. No focus trap. Empty state does not capture or restrict focus.
- **Color is not the only signal** — Illustration and text use `theme-text-secondary` (neutral-600/neutral-400) which meets contrast against `theme-surface`. CTA uses primary-600 with `theme-on-primary` text. No status conveyed by color alone.
- **Compact variant accessibility** — Compact removes illustration but keeps heading + description. Heading level still applies. Ensure the compact empty state is still discoverable by heading navigation.
- **Live region not needed** — Empty states are static content replacements, not dynamic announcements. Do not use `aria-live`. If content loads asynchronously, announce the result via a separate toast or status region.
- **Internationalization** — All text props (title, description, CTA labels) accept translated strings. Illustration is culture-neutral. Layout supports RTL via flex-direction reversal on the container.