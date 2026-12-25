# Tabs Component

A horizontal row of tabs that switches one visible content panel at a time, with an underline indicator, optional counts, and overflow scrolling.

## Default Component

The default underline tablist: Profile, Goals, Applications, and Settings, with Profile selected. The reusable node below is the tablist itself; the preview shows it driving real profile content.

## Component Variants

Type changes the tab style: underline (default), enclosed, or pills. Size changes the tab density. States show default, hover, active, disabled, a tab with a badge count, and a scrollable overflow row.

### Type

**Underline (default)** — A bottom indicator slides to the active tab. Labels use theme-text-primary when active, theme-text-secondary when inactive.

**Enclosed** — Each tab wraps in a surface. Active uses primary-100 background with primary-700 text; inactive uses theme-surface-muted with theme-text-secondary.

**Pills** — Full-rounded backgrounds. Active uses primary-600 fill with theme-on-primary text; inactive uses theme-surface-muted with theme-text-secondary.

### Size

**sm** — Compact padding (8px vertical, 12px horizontal) and 12px label size.

**md (default)** — Standard padding (10px vertical, 16px horizontal) and 14px label size. lg is not available for tabs.

### State

**Default** — Active tab shows primary-600 underline; inactive tabs show theme-border underline.

**Hover** — Hovered inactive tab lightens to primary-400 underline with primary-600 label.

**Active (selected)** — The selected tab has primary-600 underline and theme-text-primary label.

**Disabled** — All tabs at 40% opacity with theme-border underline; removed from keyboard roving tabindex.

**With badge count** — Tabs may display a pill badge (danger-600, primary-600, or success-600) with a count. The badge is decorative; the count is announced via aria-label on the tab.

**Scrollable overflow** — When tabs exceed the container width, the tablist becomes horizontally scrollable. Arrow keys scroll the row; the active tab remains focused.

---

## Component Properties Documentation

Tabs is a composite of a tablist and tabpanels. The tablist is a horizontal row of tab buttons; each tab controls one panel. Use the type, size, and orientation properties to adapt the style. Panels render below the tablist and only the active panel is visible.

| Property | Values | Default | Description |
|----------|--------|---------|-------------|
| type | `"underline" \| "enclosed" \| "pills"` | `"underline"` | Visual style of the tab. Underline shows a bottom indicator; enclosed wraps each tab in a surface; pills use full-rounded backgrounds. |
| size | `"sm" \| "md"` | `"md"` | Tab density. sm reduces padding and font size; md is the standard size. lg is not available. |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Layout direction of the tablist. Vertical stacks tabs and places panels beside them. |
| activation | `"auto" \| "manual"` | `"auto"` | auto activates on focus (keyboard); manual requires Enter/Space or click. Auto is recommended for most cases. |
| tabs | `TabConfig[]` | required | Array of tab objects: { id, label, badge?, disabled?, panel }. |
| onChange | `(id: string) => void` | — | Fires when the active tab changes. Receives the new tab id. |
| defaultIndex | `number` | `0` | Initial active tab index (0-based). |
| className | `string` | — | Optional CSS class for the root tablist element. |

---

## Component Motion Documentation

The underline indicator slides smoothly between tabs when the selection changes. The tab panel crossfades. All motion respects prefers-reduced-motion and becomes instantaneous when reduced motion is enabled.

• Underline indicator slides horizontally between tabs over 200ms with ease-out easing when the active tab changes.

• Tab panel content crossfades over 200ms; the old panel fades out while the new panel fades in.

• Hover state on tabs uses a fast 120ms transition for the label color and underline color change.

• Focus ring appears immediately on keyboard navigation with no animation; the underline indicator still slides.

• When prefers-reduced-motion is set, all sliding and crossfade transitions are disabled; state changes are instantaneous.

---

## Component A11y Documentation

Tabs implements the ARIA tabs pattern: a tablist with role=tablist containing tab buttons with role=tab, each controlling a tabpanel with role=tabpanel. Keyboard navigation follows the arrow key pattern; activation mode is configurable.

• Root element has role=tablist with aria-orientation matching the orientation prop (horizontal or vertical).

• Each tab button has role=tab, aria-selected=true when active, aria-controls pointing to its panel id, and tabindex=0 (active) or -1 (inactive).

• Each panel has role=tabpanel, aria-labelledby pointing to its tab id, and is hidden with hidden attribute when inactive.

• Arrow keys navigate between tabs: Left/Right for horizontal, Up/Down for vertical. Home/End jump to first/last tab.

• activation=auto activates on focus (roving tabindex); activation=manual requires Enter/Space. Auto is default and recommended.

• Disabled tabs have aria-disabled=true and are removed from the roving tabindex order; they remain focusable via mouse but not keyboard.

• Visible focus ring uses primary-500 at 2px with 2px offset; never rely on the underline indicator alone for focus indication.

• Badge counts on tabs are announced via aria-label on the tab button (e.g., "Goals, 12 notifications"); the badge itself is decorative.

• Scrollable overflow: the tablist has tabindex=0 and arrow keys scroll the tab row; scroll position is not announced but the active tab remains focused.