# Component Guidelines

Components must expose semantic HTML-compatible properties rather than visual-only flags. Every component specification must document content, states, variants, sizing, keyboard behavior, and invalid combinations.

## Component Boundary

Components are grouped into tiers by role, not by name. Primitives are HTML-adjacent building blocks with a native element or a single behavior and form the first Pencil row. Composites assemble primitives into a larger, self-contained unit and form the second row. Patterns are page-level regions and shells that repeat across pages and form the third row. A component belongs to exactly one tier, chosen by its role rather than its size.

## Layout

Use explicit component dimensions and flexible internal layouts. Keep all visible variants inside their parent frame. Top-level Pencil component frames are aligned to the top and separated by 100px.

## Input Contract

Input keeps native-like types together: text, email, password, number, search, tel, url, and date. It also documents full-border and underline appearances, where the underline appearance has no placeholder and uses the visible label plus a bottom-border focus transition. It documents hover, focus, filled, disabled, readonly, invalid, valid, loading, sizes, labels, descriptions, errors, custom error-state matching, icons, password visibility, and number controls. The implementation must preserve native `type`, `name`, `autocomplete`, `inputMode`, and ARIA semantics.

Textarea, Select, and boolean controls remain separate because their native behavior and keyboard contracts differ materially.

Progress must show the maximum track boundary and may expose a numeric legend through `showLabel`. Accordion content expands directly below its trigger inside the same item; it must not appear as a detached card.

## Variants

Semantic variants must be grouped separately from sizes and states. Do not combine mutually exclusive variants into a single visual sample. If a variant changes behavior, document the behavior before showing the styling.

## Responsive contract

Guiar is mobile-first: every component is designed at the narrow viewport first and enhanced upward. The narrow presentation must stand on its own; wider layouts add capacity, they never rescue a broken narrow one.

### Breakpoints

| Token | Width | Typical device |
| --- | --- | --- |
| `sm` | 640px | Large phones, landscape phones |
| `md` | 768px | Tablets, folded devices |
| `lg` | 1024px | Laptops, small desktops |
| `xl` | 1280px | Desktops |

Breakpoints are content-driven: a component switches when its own content stops fitting, not when the screen crosses an arbitrary number. The tokens are the shared reference points for implementation.

### Rules

1. **Narrow baseline** — at 360px every component is fully usable with no horizontal page scroll. The only sanctioned horizontal scroll regions are `Table layout: scroll` and `Chart` on small viewports.
2. **Touch targets** — interactive targets are at least 44×44px on touch viewports; visual spacing may be tighter, hit areas may not.
3. **Content priority** — when space runs out, stack or hide secondary content before truncating or reordering primary content. The primary action is never dropped.
4. **Two presentations** — components with distinct mobile and desktop presentations document both, choose one default, and state in the docs when to use each.
5. **Overlay pairing** — surfaces that do not fit narrow viewports pair with a sibling or state: Dialog ↔ Sheet, docked Sidebar ↔ overlay Sidebar, page Sidebar ↔ Bottom bar.
6. **Desktop-only components** — Kbd and Resizable container are hidden on touch-only viewports instead of being squeezed onto them.

### Components with a mobile presentation

| Component | Property | Default | Narrow presentation | Wide presentation |
| --- | --- | --- | --- | --- |
| Table | `layout` | `stacked` | rows reflow into cards | horizontally scrollable grid |
| Sidebar | `layout` | `persistent` | off-canvas overlay with scrim | docked column |
| Toast | `viewport` | `desktop` | full-width bar at the top | 360px corner card |
| Breadcrumb | `layout` | `trail` | back link + current page | full trail with separators |

### Already responsive without a variant

Page header (nav collapses into a menu button), Pagination (`compact`), Chart (scrollable on small viewports), Callout (stacks inline), Input OTP, Bottom bar (mobile-only navigation), Sheet (the mobile sibling of Dialog).
