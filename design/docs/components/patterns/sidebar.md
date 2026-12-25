# Sidebar Component

App-level navigation sidebar with collapsible sections, active item highlighting, and a collapse toggle. The brand mark and the account entry point live in the page header, so the sidebar stays focused on navigation.

---

## Default Component

Guiar app sidebar with a collapse toggle at the top and navigation items (Início, IDP, Metas, Reflexão, Revisão, Notificações). No logo and no user block: the brand mark and the account entry point live in the page header. Default state is expanded at md width (260px).

### Component Structure

The reusable `Sidebar` component (260px fixed on desktop; the mobile drawer uses `width: min(320px, 85vw)`) contains:

- **Header**: collapse toggle only, left-aligned with the navigation icon column (36×36px, `$theme-surface-muted`, `$radius-md`) — brand and account live in the page header. Icon is Lucide `panel-right` when expanded and `panel-left` when collapsed; on hover it swaps to the matching `-close` variant (`panel-right-close` / `panel-left-close`).
- **Navigation**: Vertical list of items with icons (Lucide), labels (Urbanist 14px), and an optional badge — Início (`house`), IDP (`map`), Metas (`target`), Reflexão (`sparkles`), Revisão (`clipboard-check`), Notificações (`bell`). Active item: 3px `$primary-600` left indicator, label `$theme-text-primary` at weight 600, icon `$primary-600`; inactive items use `$theme-text-secondary` at weight 400 (`$weight-regular`). Notificações carries the optional badge (`$danger-100` background, `$danger-600` text) with a count.

All areas share a 16px horizontal padding; nav items use 12x12px padding at a fixed 40px height, and badges 4x8px padding, all on the 4px grid.

### Preview Scene

App viewport (760×400px) showing the sidebar on the left (260px) and the main content area with the Início heading, a description, and four cards from the current IDP (metas em andamento, marcos concluídos, evidências recentes, próxima revisão).

---

## Component Variants

State covers expanded (default), collapsed (icon-only rail), active item expanded, and notifications badge. Layout covers the docked and off-canvas presentations. Size covers md (260px default), lg (320px), and sm (220px compact). Mutually exclusive states and sizes are shown separately.

### Layout

- **persistent** (default) — the sidebar is docked beside the content and participates in the layout. Use it at `md` (768px) and above, where horizontal space allows a dedicated column.
- **overlay** — the sidebar floats above the content behind a dimmed scrim and slides in from the leading edge. Use it below `md` and on touch-first viewports, opened by the page header's menu button and closed by the scrim, Escape, or navigation.

### State

| Variant | Description |
|---------|-------------|
| **Expanded (default)** | Full sidebar at 260px with all labels visible, Início active |
| **Collapsed (icon-only)** | 72px rail, labels hidden, icons centered, toggle icon changes to `panel-left` |
| **Active item expanded** | Metas active (3px `$primary-600` indicator, `$theme-text-primary`/600 label, `$primary-600` icon), Início inactive |
| **With notifications badge** | Notificações shows "3" badge (`$danger-100`/`$danger-600`) |

### Size

| Variant | Width | Use Case |
|---------|-------|----------|
| **sm (220px)** | 220px | Compact layouts, dense information |
| **md (260px) default** | 260px | Standard desktop, balanced label space |
| **lg (320px)** | 320px | Long labels, multi-language, generous spacing |

Collapsed width is always 72px (icon-only rail) regardless of expanded size.

---

## Component Properties Documentation

Sidebar is an app-level navigation pattern. It renders a nav landmark with collapsible items and active item tracking. Width and collapse state are controlled by the parent layout.

| Property | Values | Default | Description |
|----------|--------|---------|-------------|
| `layout` | persistent \| overlay | persistent | Docked column in the layout (persistent) or off-canvas drawer over a scrim (overlay). |
| `width` | `'sm' (220px) \| 'md' (260px) \| 'lg' (320px)` | `'md'` | Sidebar width when expanded. Collapsed width is always 72px (icon-only rail). |
| `collapsed` | `boolean` | `false` | When true, shows icon-only rail at 72px. When false, shows full sidebar at configured width. |
| `activeSection` | `string (section id)` | `undefined` | ID of the currently active navigation section (`home`, `idp`, `metas`, `reflexao`, `revisao`, `notificacoes`). Highlights the item and expands its subsection if applicable. |
| `sections` | `SidebarSection[]` | `required` | Array of navigation items. Each item has id, label, icon, an optional badge, and optional children for sub-navigation. Default set: Início, IDP, Metas, Reflexão, Revisão, Notificações. |
| `onNavigate` | `(sectionId: string) => void` | `required` | Callback fired when a navigation item is activated. Receives the section ID. |
| `onToggleCollapse` | `(collapsed: boolean) => void` | `undefined` | Callback fired when the collapse toggle is pressed. Allows parent to persist collapse state. |
| `ariaLabel` | `string` | `'Main navigation'` | Accessible label for the nav landmark. Should be localized. |

### Section Type Definition

```ts
interface SidebarSection {
  id: string; // 'home' | 'idp' | 'metas' | 'reflexao' | 'revisao' | 'notificacoes'
  label: string;
  icon: string; // Lucide icon name (house, map, target, sparkles, clipboard-check, bell)
  badge?: string | number; // optional count, shown on Notificações
  children?: SidebarSection[]; // for sub-navigation
}
```

---

## Component Motion Documentation

Sidebar collapse/expand is the primary motion. Badge pulses for notifications. All motion respects prefers-reduced-motion.

- **Collapse/expand**: the sidebar width transitions over 250ms with `cubic-bezier(0.32, 0.72, 0, 1)`. Labels fade out/in over 150ms (staggered) during collapse/expand. The toggle icon swaps between `panel-right` (expanded) and `panel-left` (collapsed); on hover it crossfades to the matching `-close` variant (`panel-right-close` / `panel-left-close`) over 150ms with `ease-standard`.
- **Badge pulse**: when a new notification arrives, the badge on Notificações scales from 1 to 1.15 and back over 1600ms (infinite loop) with `ease-standard`. Pulse stops when the item is visited.
- **Active indicator**: the 3px left border on the active item slides vertically to the new item over 200ms with `ease-standard` when navigation changes.
- **Section expansion**: if a section has children, the sub-menu slides down/up over 200ms with `ease-standard` (motion-normal).
- **Overlay open/close**: in `layout: overlay` the drawer slides from the leading edge over 250ms with `cubic-bezier(0.32, 0.72, 0, 1)` while the scrim fades to 100% over motion-fast (150ms); reduced motion keeps an opacity-only scrim with an instant drawer.
- **Reduced motion**: with `prefers-reduced-motion`, all transitions are instant (0ms). Width snaps, labels toggle visibility, the toggle icon swaps without crossfade, badge does not pulse, active indicator jumps.

---

## Component A11y Documentation

Sidebar is a primary navigation landmark. It must preserve focus order, communicate state to assistive technology, and meet touch target requirements in both expanded and collapsed modes.

- **Landmark**: wrap the sidebar in a `<nav>` element with `aria-label="Main navigation"` (localized). This identifies it as the primary navigation region.
- **Current page**: the active navigation item must have `aria-current="page"`. Only one item carries this at a time.
- **Collapse toggle**: the collapse/expand button must have `aria-expanded` reflecting the current state (true when expanded, false when collapsed) and `aria-controls` pointing to the navigation list it toggles.
- **Focus order**: when collapsed, the tab order must skip hidden labels and only traverse visible icons. The collapse toggle remains first in the sidebar's focus order. The account entry point lives in the page header, so the sidebar contains no trailing interactive block. Focus must not be trapped in the sidebar.
- **Keyboard navigation**: ArrowDown/ArrowUp move between navigation items. Enter/Space activates an item. Escape does not close the sidebar (it is persistent), but closes any expanded sub-menu.
- **Sub-menus**: if a section has children, the parent item has `aria-haspopup="true"` and `aria-expanded`. The sub-menu is a `<ul>` with `role="group"` labelled by the parent. Roving focus within sub-menus.
- **Touch targets**: all interactive elements (navigation items and the collapse toggle) must meet 44×44px minimum. In collapsed mode, icon hit areas are padded to 44px.
- **Badge announcements**: notification badges use `aria-label="X new items"` on the parent navigation item (e.g., Notificações). The count is not announced automatically; screen reader users hear it when focusing the item.
- **Contrast**: all text meets WCAG 2.1 AA against its background. Active item uses `$theme-text-primary` at weight 600 with a `$primary-600` icon and indicator on `theme-surface` (verified). Inactive items use `$theme-text-secondary` on `theme-surface` (verified). Focus ring is 2px primary-500 with 2px offset.
- **Reduced motion**: `prefers-reduced-motion` disables all transitions. Width changes, label fade, toggle icon swap, badge pulse, and active indicator slide all become instant.
- **No focus trap**: the sidebar is a persistent navigation region, not a modal. Focus moves freely between sidebar and main content. Tab order follows DOM order.
- **Overlay mode**: below `md` the sidebar behaves as a dialog: `aria-modal="true"` while open, focus is trapped inside, Escape and scrim click close it, and focus returns to the menu button that opened it.
- **Collapsed mode labels**: when collapsed, navigation item labels are hidden with `display:none` (not `visibility:hidden`) so they are removed from the accessibility tree. Only the icon and `aria-label` remain.
- **Internationalization**: all visible labels (item names, aria-labels) must be externalized for translation. Icon-only tooltips in collapsed mode use the same translated labels.