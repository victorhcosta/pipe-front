# Color Usage

## State Mapping

For a branded action, use `primary-600` in the default state, `primary-700` on hover, `primary-800` on active or pressed, and `neutral-300` with `neutral-500` text when disabled. Use `primary-500` for focus indication (light theme) or `primary-400` (dark theme), not as the default fill.

For accent actions, use `accent-600`, `accent-700`, and `accent-800` using the same state progression. Outline, ghost, and link actions use the selected color family for border and label; outline hover fills `<color>-50` and active fills `<color>-100`.

Accent uses `accent-500` for emphasis, `accent-600` for hover, and `accent-700` for active. It must not be the only signal for a destructive or invalid state. Accent always carries dark text (`neutral-950`): `#1A130E` on `accent-500` is 8.97 AAA. When accent must carry text on a light background, use `accent-700` on `accent-100` (4.68 AA). Accent-500 on Tangy White fails (1.98) and is never used for text.

## Surfaces and Text

- Page background: `neutral-50` or `neutral-100`.
- Raised surface: `neutral-50` or the lightest neutral variable.
- Primary text: `neutral-950`.
- Secondary text: `neutral-600`.
- Subtle text: `neutral-500`, only when contrast remains sufficient.
- Field border: `neutral-300`.
- Field hover border: `neutral-400`.
- Field focus border: `primary-500` (light) / `primary-400` (dark).

## Semantic Feedback

- Success uses `success-600` for the main signal and lighter success steps for backgrounds.
- Warning uses `warning-600` for the main signal and lighter warning steps for backgrounds.
- Danger uses `danger-600` for the main signal and lighter danger steps for backgrounds.
- Info uses `info-600` for the main signal and lighter info steps for backgrounds.
- Every semantic message must include text or an icon with an accessible label; color alone is insufficient.

## Contrast

Always verify text against its actual background. Use dark text on light steps and light text on strong steps. Do not use accent colors for long paragraphs or low-contrast metadata.

## Theme behavior (light & dark)

| Role | Light theme | Dark theme |
|------|-------------|------------|
| Primary action fill | `primary-600` (white text, 7.17 AAA) | `primary-300` (dark text, 7.87 AAA) |
| Accent action fill | `accent-600` (white text, 6.66 AA) | `accent-300` (dark text, 8.00 AAA) |
| Accent CTA fill | `accent-500` with dark text (8.97 AAA) | `accent-400` with dark text (9.68 AAA) |
| Focus ring | `primary-500` (4.78 AA on light) | `primary-400` (5.46 AA on dark) |
