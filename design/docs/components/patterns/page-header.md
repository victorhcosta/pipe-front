# Page header component

The top region of a page: identity, primary navigation, and global actions that stay consistent across pages.

A full-width top bar with three zones: the logo image and primary navigation, an optional page-context breadcrumb, and global actions. It sits on the theme surface with a bottom border, 64px height, and 24px horizontal padding. The default (public) composition pairs the logo with the five-destination nav (Product, Start guide, FAQ, Terms of Use, Privacy) and the Sign in and Get started actions; the authenticated app swaps the nav for the Home / IDP / Goals breadcrumb and adds search, the New goal quick action, notifications, and the account menu.

## Default component

A full-width top bar with three zones: the logo image and primary navigation, an optional page-context breadcrumb, and global actions. It sits on the theme surface with a bottom border, 64px height, and 24px horizontal padding. The default (public) composition pairs the logo with the five-destination nav (Product, Start guide, FAQ, Terms of Use, Privacy) and the Sign in and Get started actions; the authenticated app swaps the nav for the Home / IDP / Goals breadcrumb and adds search, the New goal quick action, notifications, and the account menu.

- Landmark: the page's top-level `header` banner region.
- Composition: the logo image (`design/exports/logo/logo-full.png`, the horizontal lockup) as the brand; primary nav (Product, Start guide, FAQ, Terms of Use, Privacy) in the public header; and actions — "Sign in" (outline) + "Get started" (primary) on public, the search field with the ⌘K hint, the "New goal" quick action, the notification bell (unread indicator with an accessible count) + account menu on app. The app header shows the page breadcrumb (Home / IDP / Goals); the IDP context pill ("My IDP", lucide `target` icon in `$primary-600`, `$radius-full`) remains available via `idpContext`.
- Surface: `theme-surface`, 1px bottom `theme-border`, `$radius` corners on preview only.
- Spacing: 64px height, 24px horizontal padding, 24px between the start and actions zones.

The `Page header` component is reusable and renders full-width inside a page. The preview shows four example pages stacked vertically: a Desktop example with the public header above a hero block, a Mobile example with the menu-button header above a compact hero, an App example with the authenticated header above a page context block, and a Dark surface example whose page subtree is scoped to `mode: dark` — the header renders over a Tangy Black page (`$theme-background` in dark) with light text and borders, and the brand switches to the inverted `logo-full-dark.png` asset.

## Component variants

Variants cover type (public, app, minimal), state (default, scrolled, mobile with a menu button), and composition (brand + nav + actions, IDP context, notifications + account menu). Cells are stacked vertically, one variant per row, each rendering the header at a full 1280px width so navigation and global actions stay visible.

### Type

Public leads with logo, navigation, and the acquisition actions; the authenticated app shows the page breadcrumb, search, and the New goal quick action alongside notifications and the account menu; minimal is a single compact row.

- **Public (default)** — logo + nav (Product, Start guide, FAQ, Terms of Use, Privacy) + "Sign in" and "Get started" actions; page context, search, quick action, IDP context, notifications, and account menu hidden.
- **App** — logo + page breadcrumb (Home / IDP / Goals) + search ("Search…" with the ⌘K hint) + "New goal" quick action + notification bell + account menu; primary nav and auth actions hidden. The IDP context pill stays available via `idpContext` (default `false`).
- **Minimal (single row)** — logo + account menu only; a single compact row. Composition unchanged, now using the logo image.

### State

Default sits flush with a bottom border. Scrolled adds a soft shadow and a stronger edge once content moves under it. Mobile replaces navigation with a menu button.

- **Default** — flush header with a 1px bottom border and no elevation.
- **Scrolled — elevation** — adds a soft outer shadow and a stronger bottom border.
- **Mobile — menu button** — a menu button opens the mobile navigation; the primary nav collapses and is replaced by the button.

### Composition

Compose the zones by need: brand + navigation + actions for public pages, page context + search + quick action for the authenticated workspace, or the IDP context pill (idpContext) when the current plan needs emphasis.

- **Brand + nav + actions** — the baseline public composition.
- **IDP context** — the "My IDP" pill placed after the start zone when `idpContext` is set.
- **Notifications + account menu** — a focused app/header composition.

## Component properties documentation

Page header exposes semantic composition rather than visual-only flags. Set the type and the zones to show (pageContext, search, quickAction, idpContext, notifications, accountMenu); sticky and scrolled describe behavior, not styling. Keep navigation and global actions in the header landmark.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `type` | `public \| app \| minimal` | `public` | Header composition for the public base, the app shell, or a single row. |
| `sticky` | `boolean` | `false` | Pins the header to the top of the viewport while content scrolls beneath. |
| `scrolled` | `boolean` | `false` | Adds a soft shadow and a stronger bottom border once the page has scrolled. |
| `idpContext` | `boolean` | `false` | Shows the "My IDP" context pill (lucide `target`, `$primary-600`, `$radius-full`) after the start zone. App headers only. |
| `notifications` | `boolean` | `false` | Shows the notification bell with an unread indicator (app header). |
| `accountMenu` | `boolean` | `false` | Shows the avatar menu trigger at the end of the actions zone (app header). |
| `activeItem` | `route key` | — | Marks the current primary link and sets `aria-current`. |
| `mobileMenu` | `boolean` | `false` | Shows the menu button that opens the mobile navigation panel. |
| `menuOpen` | `boolean` | `false` | Controls the expanded state of the mobile navigation panel. |
| `pageContext` | `boolean` | `false` | Shows the page breadcrumb context (Home / IDP / Goals) in the app header. |
| `search` | `boolean` | `false` | Shows the search field with the Cmd+K shortcut hint in the app header. |
| `quickAction` | `boolean` | `false` | Shows the primary quick action (New goal) in the app header. |

## Component motion documentation

The header is quiet and functional: motion only confirms that it has become sticky or that a menu opened. The page content never moves to make room.

- Sticky reveal: after the page passes the header height, the header stays pinned and gains its scrolled border and shadow over motion-normal (200ms) ease-standard.
- Scrolled state: the bottom border strengthens and the soft shadow fades in over motion-fast (120ms) ease-standard, with no layout shift because the header keeps its height.
- Mobile menu: the navigation panel expands and collapses over motion-slow (300ms) ease-standard while the menu button cross-fades between menu and close icons.
- IDP context and app tools: the breadcrumb, search, and quick action render with the header and never animate independently; the IDP pill fades in over motion-fast (120ms) ease-standard when it becomes visible, and its zone keeps its height so nothing reflows.
- Reduced motion: pinning, border, and shadow changes become immediate, and the mobile menu opens with opacity only, with no slide.

## Component a11y documentation

The header is the page's banner landmark. It must expose navigation and global actions with correct semantics, predictable focus order, and a visible skip link.

- Landmark: render as the page's top-level `header` banner, with exactly one banner per page and the primary navigation inside it.
- Brand: the logo image is a link with an accessible name "Guiar"; inside it the image is decorative so the name is announced once.
- Breadcrumb: rendered as a `nav` landmark labelled "Breadcrumb"; the current page exposes `aria-current="page"` and the separators are hidden from assistive technology.
- Navigation: place the five primary links (Product, Start guide, FAQ, Terms of Use, Privacy) in a `nav` element labelled "Primary"; the current page exposes `aria-current="page"`. The app header omits the nav entirely, so the landmark content is not duplicated.
- Skip link: the first focusable element is "Skip to main content", visible on focus, targeting the `main` landmark.
- Focus order: skip link, logo, page breadcrumb (app), primary navigation (public), search, quick action, "Sign in", "Get started", notifications, account menu, then page content, matching the visual order. Zones hidden by the current type are skipped entirely.
- Notifications: the bell has an accessible name that includes the unread count, and the count is never conveyed by colour alone.
- Account menu: the avatar trigger is a button with `aria-haspopup="menu"` and `aria-expanded`, and focus returns to it when the menu closes.
- IDP context: the pill is a link with an accessible name that identifies the active IDP (for example, "My IDP"); the icon is decorative and the active state is never conveyed by colour alone.
- Mobile menu: the menu button exposes `aria-expanded` and controls the panel; focus moves into the panel and returns to the button on close.
- Sticky header: it must not obscure focused content; anchored sections use `scroll-margin-top` equal to the header height.
- Contrast: navigation, icon, and text colours meet WCAG 2.2 AA against `theme-surface` in both light and dark modes.
- Logo asset: `logo-full.png` is the dark-ink lockup; on dark surfaces use the inverted light asset so the wordmark keeps contrast. The Dark surface preview demonstrates this with `logo-full-dark.png`; the swap cannot be theme-conditional inside a Pencil image fill (image URLs are plain strings and do not bind to variables), so it is a runtime decision in the frontend.
