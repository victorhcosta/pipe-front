You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## Documentation Language

- All documentation written for this project must be in English. This includes AGENTS.md, CONTEXT.md, ADRs, and any inline docs. Code comments and user-facing strings follow the product language (Portuguese-BR), but technical documentation is always in English.

## Import Organization

Imports must be separated into three groups, with a blank line between each group:

```ts
import { Component } from "@angular/core";

import { LucideAngularModule } from "lucide-angular";

import { ButtonComponent } from "../button/button.component";
```

1. Standard Angular imports
2. External library imports
3. Local file imports

The blank line between each group is required.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Do NOT set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly. `OnPush` is the default in Angular v22+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

## Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `model()` for two-way bound properties with `[(prop)]` syntax instead of pairing `input()` with `output()`
- Use `computed()` for derived state
- Use `linkedSignal()` for state derived from multiple reactive sources that must stay synchronized
- Prefer inline templates for small components
- Prefer Signal Forms (`@angular/forms/signals`) for new forms. They are stable in Angular v22+ and provide signal-based state, type-safe field access, and schema-based validation.
- When not using Signal Forms, prefer Reactive forms over Template-driven ones.
- Do NOT use `ngClass`, use `class` bindings instead.
- Do NOT use `ngStyle`, use `style` bindings instead.
- Do NOT import `CommonModule`, import only the directives and pipes the template uses, such as `AsyncPipe` or `DatePipe`.
- When using external templates/styles, use paths relative to the component TS file.
- **Prioritize Tailwind classes over generating custom CSS whenever possible.** Only create `.css` files when it is not viable to solve with Tailwind utilities or already-defined design tokens.
- Components must be created under `src/app/components/` (never under `src/app/ui/` or other locations).
- When a component exists in Angular Material, implement it as a **wrapper** around the Material component — do not reimplement it from scratch. Wrapper components do not need automated prop tests.

## Testing

- Every component must be generated with a test.
- Use Testing Library whenever it makes sense.
- Tests must be written in the format `it('should [result] when [action] [condition]')` or `it("shouldn't [result] when [action] [condition]")` for the negative case. This applies to every single test.
- Wrapper components around Angular Material do not need automated prop tests.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like `new Date()` are available.

## Services

- Design services around a single responsibility
- Use `providedIn: 'root'` for singleton services
- Prefer the `@Service` decorator over `@Injectable({providedIn: 'root'})` for new singleton services (Angular v22+)
- Use the `inject()` function instead of constructor injection

## Internationalization (i18n)

The application supports i18n with three languages: **Portuguese (Brazil)** (`pt-BR`), **English** (`en`) and **Spanish** (`es`).

### Library

- Use `@ngx-translate/core` together with `@ngx-translate/http-loader`.
- Translation resources live in `src/assets/i18n/<lang>.json` (`pt-BR.json`, `en.json`, `es.json`) and are registered as build assets in `angular.json`.
- Configure the root translation service in `src/app/app.config.ts`:
  - `provideTranslateService({ lang, fallbackLang, langs })` — default/fallback is `pt-BR`.
  - `provideTranslateHttpLoader({ prefix: 'assets/i18n/', suffix: '.json' })`.
  - Add `provideHttpClient(withInterceptors([acceptLanguageInterceptor]))` so every HTTP request carries the `Accept-Language` header with the active language.
- Initialize the language via an `APP_INITIALIZER` that calls `TranslationService.init()`.

### Language preference persistence

- **Unauthenticated user:** preference stored in `localStorage` only.
- **Authenticated user:** preference saved in the account profile, with a local cache for fast initialization (read cache first, sync with the profile in the background).
- **First visit:** detect the browser language (`navigator.language` / `TranslateService.getBrowserLang()`), resolving to one of the supported languages (exact match, then base-language match, e.g. `pt` → `pt-BR`, `en-US` → `en`).
- **Fallback:** `pt-BR`.

### Dates, numbers and currencies

`ngx-translate` only translates text. It does **not** localize dates, numbers or currencies. For those, use:

- `Intl.DateTimeFormat` for dates/times.
- `Intl.NumberFormat` for numbers and percentages.
- `Intl.NumberFormat` with `style: 'currency'` for monetary values.
- Angular's own localization resources (locale data, `DatePipe`, `DecimalPipe`, `CurrencyPipe`) when the template pipes are used.

Always pass the active language (the `currentLang` signal) to the `Intl` constructors / pipe locale so output follows the selected language.

### Usage in components

- Prefer `inject(TranslationService)` over constructor injection.
- Read the active language reactively through `TranslationService.currentLang` (a signal).
- Change language with `await translationService.setLanguage('pt-BR' | 'en' | 'es')`.
- In templates, use the `translate` pipe: `{{ 'home.nav.dashboard' | translate }}`.
- Keep `document.documentElement.lang` in sync with the active language (handled by `TranslationService`).

## Pull Request Reviews

- The agent NEVER auto-approves (approves) Pull Requests, even when acting under the user's account. PR approval is the user's exclusive responsibility.
- The agent may open PRs, commit branches, and configure branch protection, but must NOT run `gh pr approve`, `gh pr merge --admin`, or any action that replaces human PR approval.
- If a PR requires approval (branch protection rules), the user must approve it manually in the GitHub UI.
- The agent only opens PRs; the user performs merges.

## Language conventions

- Commit messages, branch names, and pull request titles must always be in English.
- Use conventional commits (see `@docs/standards/conventional-commits.md`) with English subjects and bodies.
- Branch prefixes follow `@docs/standards/branching.md` and must be in English (e.g. `feat/`, `fix/`, `chore/`, `docs/`).
- Code comments and user-facing strings follow the product language (Portuguese-BR); technical documentation is always in English.

## Standards and Templates

- All conventions under `@docs/standards/` must be respected (branch prefixes, conventional commits, pre-commit hooks, release and tags).
- Every PR and issue must use a template from `@.github/ISSUE_TEMPLATE/`.
- If no appropriate template exists for a PR or issue: notify the user, create a suggested template file, wait for the user to edit it and signal satisfaction, and only then open the PR. Never open a PR without a template.

## Runtime

- CI and local development must use **Node 26**.
- Package manager is **pnpm 10** (`packageManager: "pnpm@10.13.0"`).

## Branch Prefixes

Follow `@docs/standards/branching.md`. Additional prefix:

- `design/` — branches used purely to handle design matters in Pencil.

## Merge Order

Protected branch flow enforced by workflow:

```
any branch -> dev -> staging -> prod -> main
```

- No direct commits to `dev`, `staging`, `prod`, or `main`.
- Every change starts in a work branch and moves up through pull requests.
- The agent enforces this via the `Enforce merge order` CI check; the user must not bypass it.
