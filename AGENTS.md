You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the the default in Angular v20+.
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

## Pull Request Reviews

- The agent NEVER auto-approves (approves) Pull Requests, even when acting under the user's account. PR approval is the user's exclusive responsibility.
- The agent may open PRs, commit branches, and configure branch protection, but must NOT run `gh pr approve`, `gh pr merge --admin`, or any action that replaces human PR approval.
- If a PR requires approval (branch protection rules), the user must approve it manually in the GitHub UI.
- The agent only opens PRs; the user performs merges.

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
