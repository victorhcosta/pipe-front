# ADR 0003: Component Tiers

## Status
Accepted

## Context
The design system originally split components into two groups, Primitives and Composites, and enumerated every component inside each group. As the library grows, page-level regions (page header, page footer, and similar shells) do not fit either group: they are not native building blocks, and they are not single self-contained units either. They repeat across pages and are assembled from composites.

Enumerating components in the governance documents also created churn, because every new component required editing the rules themselves.

## Decision
Group components into tiers by role, not by name:

- **Primitives** — HTML-adjacent building blocks with a native element or a single behavior. First row.
- **Composites** — assemblies of primitives forming a larger, self-contained unit. Second row.
- **Patterns** — page-level regions and shells that repeat across pages, such as page headers and footers. Third row.

A component belongs to exactly one tier, chosen by its role rather than its size. The governance documents describe the tiers generically and do not enumerate the components inside them.

## Consequences
The Pencil canvas gains a third row and a `Patterns` group, following the same layout rules as the other rows (100px between frames in a row, 200px between rows). Deciding a component's tier is a design decision recorded per component; page header and page footer are the first Patterns. Governance documents stay stable as components are added or removed.
