# Bottom Bar Component

A fixed bottom navigation bar for mobile: icon tabs with labels, an optional raised center action, badge counts, and safe-area padding.

---

## Default Component

A single-row bar docked to the bottom of a mobile viewport: five tabs with Lucide icons and 10px labels — Início (`house`, active), IDP (`map`), Metas (`target`, middle tab), Notificações (`bell`, badge "3"), Perfil (`user`) — and an 18px safe-area inset at the bottom. The active tab uses primary-600 for both icon and label.

Example scene: the bar sits under an IDP 2026 screen showing "3 de 5 marcos concluídos", a meta em andamento, uma evidência recente, and a próxima revisão semestral.

---

## Component Variants

Type sets the middle slot and badge affordances. Size sets the height. State covers the default, the highlighted item, notification badges, and scroll-driven visibility.

### Type

- **tabs** (default): Five icon+label tabs, no center slot; every tab keeps its icon.
- **center-action**: Adds a raised FAB-style primary action in the middle slot (lucide `plus`, a quick primary action such as "nova meta"). It is disabled by default and only visible when `type: center-action`. In this variant the middle tab (Metas) drops its icon and keeps its label.
- **badges**: Enables notification dots or counts on any tab.

### Size

- **default**: 72px bar height, 10px labels, 44px minimum touch targets.
- **sm**: Compact 56px bar height, 9px labels. Never use a bare `s`.

### State

- **default**: All tabs in neutral state, first tab active.
- **active item highlighted**: Active tab uses primary-600 for icon and label; `aria-current="page"`.
- **with notification badges**: Badge dot or count (caps at 99) on any tab using danger-600.
- **hidden / visible**: Controlled by scroll direction — hidden slides down off-screen, visible slides up.

---

## Component Properties Documentation

Bottom bar is a fixed mobile navigation landmark. Configure its type, size, items, and scroll visibility. The active item uses primary-600; badges use danger-600. Touch targets meet 44px minimum.

| Property | Values | Default | Description |
|----------|--------|---------|-------------|
| type | `tabs` \| `center-action` \| `badges` | `tabs` | Tabs shows icon+label items. Center-action adds the raised FAB (lucide plus, disabled by default) in the middle slot. Badges enables notification counts on items. |
| size | `default` \| `sm` | `default` | Default is 72px height with 10px labels. Sm is compact at 56px with 9px labels. Never use a bare 's'. |
| items | `array of { label, icon, href, badge?, badgeCount? }` | `[]` | Each item needs a label and Lucide icon name. Optional href for navigation. Badge shows a dot; badgeCount shows a number (caps at 99). |
| activeIndex | `number (0-based index)` | `0` | Highlights the active item with primary-600 icon and label. Also sets aria-current=page on that item. |
| safeAreaInset | `boolean \| number (px)` | `true (18px)` | Adds bottom padding for home indicator on iOS. Set a number to override, or false to disable. |
| ariaLabel | `string` | `"Primary"` | Accessible name for the nav landmark. Change if the bar serves a different purpose (e.g., 'Secondary'). |
| hidden | `boolean` | `false` | When true, the bar slides down off-screen (hidden state). Controlled by scroll direction in the app. |
| onItemPress | `(index, item) => void` | `undefined` | Callback when a tab item is pressed. Receives the item index and the item object. |

---

## Component Motion Documentation

The bar slides in from the bottom on mount and on scroll-up. It slides down off-screen on scroll-down. Active item changes crossfade. All motion respects prefers-reduced-motion.

- **Show**: the bar slides up from 100% translateY to 0 over motion-normal (200ms) with ease-standard when the page loads or on scroll-up.
- **Hide**: the bar slides down from 0 to 100% translateY over motion-normal (200ms) with ease-standard on scroll-down.
- **Active indicator**: when activeIndex changes, the icon and label crossfade from neutral to primary-600 over motion-fast (150ms) with ease-standard; no position shift.
- **Badge appear/disappear**: badge dot or count fades in/out over motion-fast (120ms) with ease-standard; no scale animation.
- **Center action (FAB)**: enters with a 150ms scale-from-0.8 + fade, exits with scale-to-0.8 + fade over motion-fast.
- **Reduced motion**: with prefers-reduced-motion, all transitions are instant — show/hide, active change, and badge changes swap state with no animation.

---

## Component A11y Documentation

Bottom bar is a nav landmark with role=navigation and aria-label. The active item receives aria-current=page. Every tab is a button or link with an accessible name. Touch targets are at least 44×44px. Icon-only states get aria-label. Badge counts are announced via aria-label on the item.

- The bar uses role=navigation with aria-label='Primary' (or custom ariaLabel) so screen readers announce it as a primary navigation landmark.
- Each tab item is a native `<button>` (for in-app actions) or `<a>` (for navigation) with an accessible name from its visible label.
- The active item receives `aria-current='page'` to communicate current location to assistive technology.
- Tabs show an icon plus a label; if a variant renders an item with only an icon, it must have an explicit aria-label matching the visible label. In the center-action variant the middle tab keeps its label so it stays announced.
- Touch targets are at least 44×44px: default size provides 72px bar height with padded items; sm provides 56px — verify on device.
- Badge notification dots use aria-label on the parent item (e.g., 'Notificações, 3 new') so the count is announced with the tab name.
- The center action FAB is a `<button>` with an aria-label describing its action (e.g., 'Nova meta'); it is disabled by default and only present when `type: center-action`.
- Focus order follows visual order left-to-right: Início → IDP → Metas → center action (Nova meta) → Notificações → Perfil. Tab key moves between items; arrow keys are not required.
- Focus ring uses primary-500 at 2px with 2px offset, visible on all interactive items including the center action.
- When hidden=true, the bar is removed from the accessibility tree (display: none or aria-hidden) so it is not reachable by screen readers or keyboard.
- Color is not the only signal: active state uses primary-600 for both icon and label; badges use danger-600 with a visible dot or number.
- Safe-area inset ensures the bar is not obscured by the home indicator on iOS, keeping all targets reachable.
- Respects prefers-reduced-motion: show/hide slide and active crossfade become instant state changes.