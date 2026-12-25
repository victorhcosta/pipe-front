# Logo assets — Brand Manual chapter 6 (PT + EN)

This document records the image assets used in chapter 6 ("Logo") of the brand manual, in both its Portuguese (P06) and English (P07) versions. Both pages use the **same image files**, so the graphic system is identical across languages.

## Pages

| Page | Language | File |
|------|----------|------|
| P06 | Português | `pencil/mvp.pen` → frame `P06 Logo` |
| P07 | English | `pencil/mvp.pen` → frame `P07 Logo` |

## Images

Both P06 and P07 reference the same two logo assets, exported from `design/exports/logo/`:

| Asset | File | Used in |
|-------|------|---------|
| Logo full (horizontal lockup) | `exports/logo/logo-full.png` | P06 + P07 |
| Logo icon (symbol only) | `exports/logo/logo-icon.png` | P06 + P07 |

## Implementation

In `pencil/mvp.pen`, each page's `Content` frame ends with a `Logo images` block containing two cells (`Logo full` and `Logo icon`). Each cell is a `$neutral-100` surface with a rounded corner, holding an image frame with `mode: "contain"`:

```
Content
└── Logo images (frame)
    ├── Eyebrow: "Logo files"
    ├── Rule
    ├── Logo full (cell)
    │   └── Logo full image → exports/logo/logo-full.png
    └── Logo icon (cell)
        └── Logo icon image → exports/logo/logo-icon.png
```

The image frames use relative URLs (`../exports/logo/logo-full.png`, `../exports/logo/logo-icon.png`) so both language versions resolve the same files.

## Synchronization

If the logo asset files change, update both `exports/logo/logo-full.png` and `exports/logo/logo-icon.png` and re-export the brand manual PDFs. The Pencil frames themselves do not need to change unless the asset file names change.
