# ADR 0004: Mascot "Nexo" for error screens (404/500)

## Status
Accepted

## Context
The pipe brand manual (`docs/brand.md`, section 6 "Iconography and imagery") states that product images must be documentary photography, never illustrative. This creates a gap for the 404 and 500 error screens, where a friendly visual presence is needed to reduce user frustration without breaking the mentor tone ("never dramatic", "always pointing to the next step").

A robot mascot was proposed to humanize error states while staying within the brand color system and motion principles.

## Decision
Create a robot mascot named **Nexo**, used as an approved exception to the "documentary photography only" rule, confined to the 404 and 500 error screens. Nexo represents the connection between candidate and vacancy. The Loading overlay deliberately keeps `logo-icon-dark` (the logo represents the product while it works; the mascot belongs to hard failure moments). Empty and recoverable-error states are text-first and do not use the mascot.

### Anatomy
- Continuous dome head floating above a compact rounded torso, **no neck** (a small area of air visibly separates head and body)
- Arms and legs detached from the torso, short, smooth, tapered, without hands/fingers/feet details — floating slightly apart from the body
- Digital face: eyes and mouth rendered as minimal digital display shapes on the head surface (two oval eyes, one small mouth), without screen frame, panel, screws or mechanical detail
- A small four-pointed star on the chest (the brand's growth star symbol) functioning as a status light — this is the only accent-color element

### Color contract

| Part | Token | Hex |
|------|-------|-----|
| Head | `primary-200` | `#A7D9C5` |
| Body and limbs | `primary-600` | `#066B4D` |
| Chest star (status light) | `accent-500` | `#7654C8` |
| Small contrasts (eyes, feet) | `neutral-600` | `#8C817B` |
| Background | `neutral-50` | `#FBF8F7` |
| Dark outlines | `primary-900` | `#073728` |

### Style
Modern cartoon with solid outlines and cel shading: solid dark outlines around every shape, flat color fill with one cel-shadow level per form, contemporary cartoon aesthetic, graphic character design, color blocking. Mature, warm and contained — never childish or chaotic. No gradients on flat surfaces; depth via solid outline + single cel-shadow level per form.

### Pose base
Full body, standing, centered, light welcome wave of one arm. Clear silhouette that works small (favicon/app icon scale).

### Variations
- `nexo-404.png`: "perdido"/lost — head slightly tilted, one arm lowered, gentle uncertain smile
- `nexo-500.png`: "cansado mas resolvido"/tired but resolved — one hand resting on chest, small reassuring smile, head level

## Consequences

### Positive
- Error screens gain a calm, brand-consistent visual anchor instead of being empty or purely textual
- Mascot works at small scale (silhouette test passed at favicon size)
- Color contract stays within the existing brand families — no new colors introduced

### Negative / risks
- Violates `docs/brand.md` section 6 (documentary photography only). This is a **documented exception** limited to error/empty states
- Name collision risk: "Nexo" is used by other companies. Accepted risk because usage is confined to internal asset filenames and error-screen copy — no public sub-brand, no dedicated domain
- The mascot is not part of the eight logo configurations; it lives in `exports/mascot/`, separate from `exports/logo/`

### Synchronization
1. Record exact hex values from `pencil/components.lib.pen` into `design-tokens.md` — done (Reference hex values table)
2. Mirror the values in `exports/mascot/README.md` — pending
3. Add a mascot section (PT/EN) to `docs/brand.md` and `pencil/brand.pen` in the same change — done (section 8 "Mascot — Nexo")
4. Export `nexo-404.png` and `nexo-500.png` into `exports/mascot/` — pending

## Linked work
Linear issue GUI-17 ("Design the access shell and states") — `https://linear.app/stackee/issue/GUI-17/design-the-access-shell-and-states-design` — references access shell states where the mascot may appear.
