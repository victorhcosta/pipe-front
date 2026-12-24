# Design Exports

This folder contains the finalized visual assets for the project.

## Logo assets

Eight configurations ship, each as a horizontal lockup and as an icon, under `logo/`.

| File | Use |
|------|-----|
| `logo/logo-full.svg` / `logo/logo-full.png` | Horizontal lockup for light surfaces (default). |
| `logo/logo-icon.svg` / `logo/logo-icon.png` | Standalone path/bridge symbol for light surfaces. |
| `logo/logo-full-dark.svg` / `logo/logo-full-dark.png` | Horizontal lockup for dark surfaces and scrims. |
| `logo/logo-icon-dark.svg` / `logo/logo-icon-dark.png` | Icon for dark surfaces and scrims (for example, the Loading overlay). |
| `logo/logo-full-mono.svg` / `logo/logo-full-mono.png` | Single-color lockup for print, engraving and color-free contexts. |
| `logo/logo-icon-mono.svg` / `logo/logo-icon-mono.png` | Single-color icon for color-free contexts and watermark. |
| `logo/logo-full-brand.svg` / `logo/logo-full-brand.png` | Lockup for brand pieces and primary-color backgrounds. |
| `logo/logo-icon-brand.svg` / `logo/logo-icon-brand.png` | Icon for avatars, social profiles and app icons. |

Use the dark asset on dark surfaces and scrims, the default asset on light surfaces, the brand assets on the primary color, and the monochrome assets when color is unavailable. Full usage rules (construction, clear space, minimum sizes, misuse) live in `docs/brand.md`.

PNGs are exported at 2× (438 × 133 for lockups, 128 × 128 for icons). SVGs keep the Outfit wordmark as live text, matching the `Outfit` 700 weight used by the identity; the wordmark is baseline-aligned to the symbol base.

## Favicon

| File | Use |
|------|-----|
| `favicon/favicon.ico` | Classic multi-size favicon: 16, 32 and 48 px embedded (PNG-compressed entries). |
| `favicon/favicon-16.png` / `favicon/favicon-32.png` / `favicon/favicon-48.png` | Individual PNG sizes for HTML `link` tags and the app manifest. |

The favicon is the symbol alone (path/bridge), without the wordmark, on a transparent background.

## Other exports

- `brand-manual/brand-manual.pdf` — the brand manual booklet, generated from `pencil/brand.pen`.
- `mascot/` — Nexo, the mascot for error screens (see `decisions/0004-mascot-nexo.md`).
- `header-exploration-alt-*.png` — header exploration directions from the approved Storefront split redesign.
