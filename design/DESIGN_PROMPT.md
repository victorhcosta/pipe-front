# Design Prompt – Foundation & Authentication (MVP)

**Project:** pipe – Career companion platform
**Target audience:** IT professionals (initial MVP) – with full i18n (Portuguese & English) built-in.

## Context & Business Goals
- **Epic:** *Foundation and Authentication* (see `business/sprint-1-clickup-manual-pack.md`).
- Objective: deliver a secure, user-friendly onboarding & login experience **before** the development sprint starts, so the UI/UX can be handed off to developers as ready-to-implement assets.
- The design must respect pipe's core domain language (application, job opportunity, application state, CV base, career summary, job artifact, BYOK key, MCP) and **privacy-first** principles.

## Deliverables (in parallel to business spec)
1. **User-flow diagrams** for:
   - Registration (email + password, password-strength meter, validation, error states)
   - Login (email, password, "show password", remember-me, loading + success, error handling)
   - Session restoration (auto-login on app launch, handling of refreshed tokens, expired sessions)
   - Logout (confirmation, redirect to login)
2. **Wireframes** (low-fidelity) for each screen in the flow, covering:
   - Mobile (320 px – 480 px) & desktop (≥ 1024 px) breakpoints.
   - Accessibility: focus order, visible focus indicator, ARIA labels, color-contrast compliant.
3. **High-fidelity mockups** (Figma/Sketch) for the final approved wireframes, including:
   - Design tokens (color palette, spacing, typography) – see `docs/design-tokens.md`.
   - Component specs for reusable UI parts: InputField, PasswordStrengthMeter, Button, AlertToast, LoadingSpinner, ErrorBanner.
   - Internationalization placeholders (e.g., `{{t "login.title"}}`).
4. **Component library assets** (SVG icons, loading spinners) ready for export to the codebase.
5. **Accessibility checklist** attached to each screen (WCAG 2.1 AA).
6. **Optional dark-mode sketch** (optional for later sprints – include if time permits).

## Design Constraints
- **i18n first:** All copy must be externalized; use simple placeholder keys.
- **Privacy-by-design:** Do not display any personal data on error screens; generic messages only.
- **Password policy:** Minimum 6 chars, mixed case, numbers, special characters – show strength meter with at least three levels.
- **Session UI:** Show a subtle "You'll stay logged in" message on successful login; indicate token-refresh activity with a non-intrusive spinner.
- **Responsive layout:** Use a single-column layout on mobile, two-column on desktop (form + illustration).
- **Branding:** Follow the pipe design system in `docs/design-tokens.md`: emerald (`primary`) is primary, violet (`accent`) is the complementary accent color. Use Outfit for the logo, IBM Plex Sans for interface text, and JetBrains Mono for data.

## Timeline (pre-sprint)
| Milestone | Due | Owner |
|-----------|-----|-------|
| Flow diagrams & wireframes | **Day 2** (before dev sprint kickoff) | Designer |
| Review & sign-off (with product & dev lead) | **Day 3** | Product & Tech lead |
| High-fidelity mockups & component specs | **Day 5** | Designer |
| Accessibility audit & assets export | **Day 6** | Designer |
| Handoff (Figma file + design-token JSON) | **Day 7** | Designer |

## Reference material
- Business spec: `business/sprint-1-clickup-manual-pack.md`
- UI standards: `docs/`
- Accessibility guidelines: `docs/a11y-guidelines.md`
- Brand assets: `docs/brand.md`

---
**Please deliver** the Figma file URL, a zip of exported SVGs, and a JSON file with design tokens. If any clarification is needed, reach out to the product owner (Victor Costa) promptly.
