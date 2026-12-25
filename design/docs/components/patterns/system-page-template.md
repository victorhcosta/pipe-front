# System page template

Pattern for system pages that render inside the shell — 404, 500 and guard screens. Header and footer slots resolve to the inherited app shell chrome; only the content slot is page-specific. For contexts that require the full footer, instantiate `Page footer` inside the footer slot.

> Pencil source: `pencil/flows/access-shell.pen` (component declared during GUI-17 while the app editor was locked to the flow file; it must be moved into `components.lib.pen`, Patterns row, and this page updated together — same-change rule of `design/AGENTS.md`).

## Default component

1440 × 768 chrome: a 64px header slot, a content slot filling the middle, and a 56px slim footer slot. The slots render the shell header/footer (or their slot labels in the pattern source) so every system page keeps the same landmarks and traversal as the product.

## Component variants

- **404 page**: content slot replaced by a horizontal composition — robot illustration (Boreal, "lost" pose) on the left, right column with the `h1` numeral, a short explanation and a primary "Back to home" action.
- **500 page**: content slot replaced by a centered vertical column — `h1` numeral, short explanation, and the primary "Try again" action placed **above** the robot illustration (Boreal, tired-but-resolved pose).

## Component properties documentation

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `headerSlot` · `contentSlot` · `footerSlot` | slots | shell chrome | Replace only the content slot per page; header and footer stay the inherited shell chrome. |
| `contentMaxWidth` | 960 \| inherit | 960 | Long system copy never becomes a full-width banner; the grid centers it. |
| `footer` | `slim` \| `full` | `slim` | Slim (56px) by default; `full` instantiates Page footer in the slot. |

## Component motion documentation

- Slots appear static; system pages add no entrance animations.
- Navigation away uses `motion-fast` (150ms) transitions only.
- `prefers-reduced-motion`: no entrance or parallax motion in system pages.

## Component a11y documentation

- Landmarks keep the shell order: header → main (content slot) → footer; every page places exactly one `h1` inside the content slot.
- Content is keyboard reachable in DOM order; system pages add no focus traps or overlays. Escape on guard screens returns to the previous route.
- System copy always pairs icon and text; status is never conveyed by color alone. Robot illustrations are decorative (empty alt).
- Contrast AA in both themes (`mode` axis); illustration panels use themed fills, never fixed brand art.
