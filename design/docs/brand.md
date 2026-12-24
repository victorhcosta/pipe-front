# pipe Brand Manual

The canonical reference for the pipe visual identity. The Pencil source is `pencil/brand.pen`; its frames mirror this document. Token values live in `design-tokens.md`, state mapping in `color-usage.md`, and the founding decisions in `decisions/0001-design-direction.md` and `decisions/0002-color-system.md`.

The manual itself is a paginated booklet, bilingual PT/EN with consecutive pages per section. This document is the text mirror of that booklet and the source of truth for the written contract.

## Contents

1. Brand essence
2. Logo
3. Color system
4. Typography and hierarchy
5. Voice and tone
6. Iconography and imagery
7. Applications
8. Mascot
9. Governance

## 1. Brand essence

pipe follows a "Career companion" direction: a confident, approachable, and modern companion for the job search that understands technology without being corporate-rigid. The identity supports the user in organizing job applications and using AI to prepare applications — from the CV to the recruiter message.

**Promise.** Applications organized, from the first record to the next step. pipe organizes your job search: where you applied, where each application stands and what to do next.

**Personality.**

| Trait | Meaning |
|-------|---------|
| Clear | Every screen answers one question. No data appears without context. |
| Structured | Every application shows its state and history on a timeline. |
| Human | It speaks like someone sitting beside you, not like a performance report. |
| Optimistic | The tone points to the next step, never to blame. The record exists to move forward. |
| Prudent | Application, job and CV data are private by default. Sharing is a decision, never a side effect. |

**Principles.**

1. Record before conclusion — the job and the application enter as data: company, description, date and context. AI starts from there, not from assumptions.
2. One context, many artifacts — the same job and CV context feeds the analysis, the tailored CV and the recruiter message. Nothing is repeated.
3. Private by default — everything starts private; sharing is an explicit decision, controlled item by item.
4. A clear next step — every application makes clear what is missing, what is ready and what to do next.

**pipe is / pipe is not.** It is a job application manager, a structured application diary and a set of AI artifacts per job. It is not a generic job board, a loose CV editor or a professional social network.

## 2. Logo

The mark combines an abstract "path/bridge" symbol — representing the connection between candidate and vacancy — and the "pipe" wordmark. Eight configurations ship; each exists as a horizontal lockup and as an icon.

### Construction

`u` is the construction unit: 1 u equals 1/64 of the icon box. Everything is drawn on an 8 u grid inside a 64 u box. The symbol is the only organic shape: its position is fixed and the point radius never moves outside the grid.

| Part | Geometry | Meaning |
|------|----------|---------|
| Path/bridge symbol | 8 u stroke, curve from 16/48 to 48/16 u, 12 u nodes, on the 8 u grid inside the 64 u box | The connection between candidate and vacancy. |
| Wordmark | Outfit 700, 52 u body, base at 56 u (the symbol base), starts at 80 u | Confidence and clarity. The only typeface in the identity. |

| Token | Value |
|-------|-------|
| Base grid | 8 u |
| Clear space | 22 u (one symbol) on every side |
| Minimum lockup | 120 u wide |
| Minimum icon | 24 u |

### Versions

| Configuration | Files | Use |
|---------------|-------|-----|
| Full — primary on light | `logo-full.png` / `.svg` | Product default, marketing material, any light background. |
| Icon — primary on light | `logo-icon.png` / `.svg` | Favicon, app icon, avatar. |
| Full — reversed on dark | `logo-full-dark.png` / `.svg` | Dark backgrounds, scrims and overlays. |
| Icon — reversed on dark | `logo-icon-dark.png` / `.svg` | Icon on a dark background. |
| Full — monochrome | `logo-full-mono.png` / `.svg` | Single-color print, engraving. |
| Icon — monochrome | `logo-icon-mono.png` / `.svg` | Color-free contexts, watermark. |
| Full — on brand color | `logo-full-brand.png` / `.svg` | Brand pieces and backgrounds in the primary color. |
| Icon — on brand color | `logo-icon-brand.png` / `.svg` | Avatar, social profile and app icons. |

### Misuse

- Do not stretch the mark on a single axis. Always scale diagonally.
- Do not recolor any element outside the approved versions.
- Do not rotate the mark. The symbol is always upright.
- Do not add shadow, outline, glow or any effect to the mark.
- Do not place the mark on a background with insufficient contrast.
- Do not re-typeset the wordmark in another family or weight.

## 3. Color system

Eight families: three brand, one neutral base, four semantic. Each brand family runs on a 50–950 scale, from the lightest to the strongest. The base of every family sits at 500.

| Family | Role | Base | Hex (500) |
|--------|------|------|-----------|
| Primary | Brand and default actions | `primary-500` | `#087F5B` (emerald) |
| Accent | Complementary, expressive CTAs | `accent-500` | `#7654C8` (violet) |
| Tangy White / Tangy Black | Surfaces and text | `neutral-50` / `neutral-950` | `#FBF8F7` / `#1A130E` |

Accent is always paired with dark text (`neutral-950`); accent-500 on Tangy White never carries light text.

Semantic families: `success`, `warning`, `danger` and `info` each use step 50 as background, step 600 as the main signal and lighter steps for borders. Every semantic message carries text or an icon with an accessible label; color alone is never the signal.

### Usage proportion

| Share | Family | Use |
|-------|--------|-----|
| 60% | Primary | Actions, brand surfaces and links. |
| 30% | Accent | Contrast and expressive surfaces. |
| 10% | Neutrals | Text, borders and backgrounds. |

### Approved combinations

Contrast ratios are measured against the real background.

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#FFFFFF` | `#066B4D` (`primary-600`) | 7.17 | AAA |
| `#1A130E` | `#FBF8F7` | 20.83 | AAA |
| `#3A3A3A` | `#FBF8F7` (`neutral-600`) | 11.30 | AAA |
| `#004658` | `#E8F5F0` (`primary-700` on `primary-50`) | 9.32 | AAA |
| `#1A130E` | `#7654C8` (`accent-500`) | 10.54 | AAA — accent always carries dark text |
| `#7654C8` | `#FBF8F7` | 1.98 | Fail — accent-500 never carries text on light |

### Rules

- Color is never the only state signal: always paired with text or an icon.
- Color never replaces information. State, error and validation always carry a label.
- Check the real pair, never the family. Light text on step 300 fails.
- No gradients in the interface. Depth comes from a 1 px border and a shadow.

## 4. Typography and hierarchy

Three families, three roles.

- **Outfit 700** — identity only. Wordmark, symbol and brand moments. Never labels, buttons or interface copy.
- **IBM Plex Sans 400 / 500 / 600 / 700** — all interface text. Never in the wordmark; the brand is not re-typeset.
- **JetBrains Mono 400 / 500** — codes, API keys, metadata, data fields. Never running text.

| Role | Size / weight | Line height | Notes |
|------|---------------|-------------|-------|
| Display | 32 px / 700 | 1.2 | Section openers. |
| Heading H1 | 24 px / 700 | 1.25 | Page titles. |
| Heading H2 | 20 px / 600 | 1.3 | Card and panel titles. |
| Body | 16 px / 400 | 1.5 | Default reading size. |
| Label | 14 px / 600 | 1.4 | Form labels, tabs, chips. |
| Caption | 12 px / 400 | 1.4 | Metadata and helper text. |

Rules: maximum measure of 65 to 75 characters per line; never more than two text sizes on a screen; labels use 600 and 700 is reserved for headings; accent never appears in running text, only in state labels.

## 5. Voice and tone

pipe speaks clearly and practically, like someone helping organize a job search: never corrective and always with the next step in sight.

**Principles.**

1. Direct, not blunt — say what has to be said with as few words as possible.
2. Human, not institutional — write like someone talking to the person, not like a system notice.
3. Always with a next step — every message ends with a clear action: review, record, generate, try again.
4. Careful with the data — describe the fact before the interpretation, and never expose what the person did not ask to share.

**Do.** "Application recorded." · "Two attachments are missing to close the application." · "Could not save. Please try again." · "Your job analysis is ready to review."

**Don't.** "Oops! Something went wrong." · "Unexpected failure (500)." · "You are using the system in an inappropriate way." · "Congrats! You are a superstar!"

**Rewrites.**

| Before | After |
|--------|-------|
| The application could not be deleted due to an inconsistency in the database. | Could not delete. Please try again in a moment. |
| You have not recorded any application in this period yet. | No applications here yet. Record your first job to get started. |

## 6. Iconography and imagery

**Icons.** 24 × 24 u grid, 2 px stroke, rounded caps, 2 u safe area. The icon set is a single family; mixing styles breaks the brand's structural clarity.

**Library.** Lucide is the official product library: 24 u grid, 2 px stroke, ISC license. Approved alternatives: Tabler and Phosphor. Never mix libraries in the same flow.

**Images.** Documentary photography, never illustrative or generic stock. Subject in a work context, natural light, neutral background. No overlaid text, decorative borders or emojis. Minimum 3:2 ratio; square crop only for avatars.

**Treatment.** Original by default. A Primary duotone at 30% is reserved for brand pieces and never appears inside the product.

## 7. Applications

| Application | Rule |
|-------------|------|
| App icon | Mark on a Primary field, 20% breathing room. Use the 1024 px PNG. |
| Favicon | The symbol alone, without the wordmark, at 16, 32 and 48 px. Ship as `favicon.ico` (16/32/48 embedded) plus `favicon-16.png`, `favicon-32.png` and `favicon-48.png`. |
| Profile avatar | The symbol in a circle, on Primary or Tangy Black. |
| Email signature | Four approved variants (A complete with lockup, B compact with symbol, C with avatar, D text-only for clients that block images). |
| Business card | Four approved variants (A white with lockup, B Primary reversed, C dark minimalist, D front with the path-rhythm pattern strip). |
| Document header | Lockup in the top left corner, 24 mm from the top. |

Anything outside these applications needs design approval before use.

### Patterns

Three background patterns carry brand pieces; none of them ever sits under text.

| Pattern | Spec | Use |
|---------|------|-----|
| P1 · Path rhythm | Three paths repeated in primary-100 to 400. | Cover backgrounds, merchandise and printed pieces. |
| P2 · Nexo field | Sparse star-like marks in accent-500 on primary-800. | Covers and social media; in the product only on confirmation screens. |
| P3 · 8 u grid | 8 u grid in neutral-200 on Tangy White. | Technical documents, presentations and product templates. |

## 8. Mascot — Nexo

**Nexo** is the pipe mascot, used as an approved exception to the "documentary photography only" rule, confined to the 404 and 500 error screens. Nexo represents the connection between candidate and vacancy — a friendly, modern presence that reduces user frustration without breaking the mentor tone ("never dramatic", "always pointing to the next step").

The Loading overlay deliberately keeps `logo-icon-dark` (the logo represents the product while it works; the mascot belongs to hard failure moments). Empty and recoverable-error states are text-first and do not use the mascot.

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

## 9. Governance

**Owner.** Product design team. Scope: brand, color, typography, iconography and voice. Review on every design token release. Current version: 2.0.0 (SemVer). The manual is republished on every change with a SemVer bump: major for identity, minor for sections and assets, patch for corrections.

**Change process.**

1. Request — open a request with the use case and the affected screen.
2. Decision — the design team decides: follow the existing system or open a documented exception.
3. Update — the change enters the system first (tokens, Pencil and documentation) and only then appears in any piece.
4. Release — the manual is republished on every token release, with the date and version in the footer.

**File inventory.** All eight logo configurations ship from `exports/` as PNG (2×) and SVG. The favicon ships as `favicon.ico` plus `favicon-16.png`, `favicon-32.png` and `favicon-48.png`. The canonical list lives in the governance chapter of the manual.

**Naming pattern.** File names are lowercase with hyphens and no spaces (for example, `logo-full.png`, `favicon-32.png`, `brand-manual.pdf`).

**Measures.** Logo grid: 8 u, 64 u box, 22 u clear space. Product spacing scale: 4, 8, 16, 24 and 32 px. Manual page: 1440 × 1024 with an 80 px margin.

**Product glossary.**

| Português | English |
|-----------|---------|
| Vaga | Job opportunity |
| Candidatura | Application |
| Estado da candidatura | Application state |
| CV base | Base CV |
| Resumo de carreira | Career summary |
| Layout de CV | CV layout |
| Técnica de CV | CV technique |
| Artefato de vaga | Job artifact |
| Provedor de IA | AI provider |
| Chave BYOK | BYOK key |
| MCP | Model Context Protocol |
| Aplicação autenticada | Authenticated application |
| Export de CV | CV export |

## Synchronization contract

This document and `pencil/brand.pen` must be updated in the same change. A token value change starts in `pencil/components.lib.pen`, is recorded in `design-tokens.md`, and only then reaches the manual and this document. No Pencil frame may be clipped, and every section here must exist as a frame in the booklet.
