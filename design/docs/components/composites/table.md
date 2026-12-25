# Table component

Rows and columns of data with sortable headers, cell types, and optional selection and actions. Use a table when the content is genuinely tabular and users need to scan, compare, or act across rows, such as a list of job applications. The Pencil documentation frame is `Table component` in `pencil/components.lib.pen` (in the `Composites` group).

## Default component

A data table built from `Table`, `Table Row`, `Table Cell`, and `Cell Content` with flexbox columns. The header uses `theme-surface-muted`, data rows use `theme-surface`, and every cell keeps a 1px `theme-border-subtle` bottom edge; the shell uses `radius-md` and a `theme-border` outline. The columns are Company (avatar + name), Role, Stage (badge), Applied (date), and Actions. The default example lists four job applications across the stages Interview, Offer, Applied, and Rejected. The preview renders the `scroll` presentation so the column hierarchy stays visible; `layout: stacked` is the default presentation.

## Component variants

Density sets row height and cell padding. Layout sets the presentation for the viewport. Selection adds a checkbox or radio column with a selected-row tint. Cell types show what a column can hold. State covers the default table, a sorted column, loading skeletons, and an empty result.

### Layout

- **stacked** (default) — every row reflows into a card: the primary identity leads the card, secondary columns render as label–value pairs, and row actions sit at the end of the card. This is the mobile-first presentation. Use it on narrow viewports, on touch-first flows, and whenever rows are records to scan vertically rather than columns to compare across rows.
- **scroll** — the full grid keeps column alignment and scrolls horizontally inside the table shell, with an edge affordance when content overflows; the page itself never scrolls sideways. Use it on wide viewports when users compare one column across many rows (stage, dates, numbers) or when the dataset carries six or more columns.

Choose `stacked` unless column comparison is the job. Implementations switch `stacked` → `scroll` at the `md` breakpoint (768px); the switch is instant at the breakpoint, with no cross-fade between presentations.

### Density

- **comfortable** (default) — 12px vertical and 16px horizontal cell padding.
- **compact** — 6px vertical and 10px horizontal cell padding, for dense lists and smaller viewports.

### Selection

- **none** (default) — no selection column.
- **single** — a radio column; one row is selectable at a time and the selected row gets a `primary-50` tint.
- **multi** — a checkbox column with a header checkbox (indeterminate when some rows are selected) and a `primary-50` tint on selected rows.

### Cell types

- **text** — a single line of `theme-text-primary` content.
- **badge / status** — a Badge with a semantic family (`info`, `success`, `neutral`, `danger`) and a text label.
- **avatar + name** — an Avatar (`primary-100` background, `primary-700` initials) beside a 600-weight name.
- **numeric / date** — right-aligned, `theme-text-secondary` content.
- **row actions** — an icon button aligned to the end of the row.

### State

- **default** — header and data rows.
- **sorted column** — the active header shows a sort arrow and reflects the direction; the arrow points up for ascending.
- **loading** — data rows are replaced by Skeleton placeholders.
- **empty** — a centered message inside the body with a short next step, shown when there are no rows.

## Component properties documentation

Table is a data grid assembled from `Table`, `Table Row`, `Table Cell`, and `Cell Content`. Columns, selection, density, and states are controlled through the documented properties; visible columns are flexbox frames.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `hierarchy` | Table → Table Row → Table Cell → Cell Content | - | Flexbox columns; each row is a horizontal frame and cells define the column widths. |
| `layout` | stacked \| scroll | stacked | Presentation: rows reflow into cards (stacked) or the shell scrolls horizontally (scroll). |
| `density` | comfortable \| compact | comfortable | Row padding and text size. Comfortable uses 12/16px cell padding; compact uses 6/10px. |
| `selection` | none \| single \| multi | none | How rows can be selected. Multi adds a header checkbox and a selected-row tint. |
| `columns` | array of column definitions | - | Per-column key, label, width, alignment, and sortable flag. |
| `rows` | array of row data | `[]` | Row objects keyed by column key; drives the body rows. |
| `caption` | string | - | Accessible name, rendered as a visible caption or a visually hidden one. |
| `sortable` | true \| false | true | Header cells expose sorting and toggle `aria-sort` when activated. |
| `stickyHeader` | true \| false | false | Keep the header row visible while the body scrolls. |
| `loading` | true \| false | false | Replace data rows with Skeleton placeholders. |
| `emptyState` | string | `No results` | Message shown when `rows` is empty; pair it with a short next action. |

## Component motion documentation

The table stays still while its state changes; only small feedback moves, and reduced motion removes it.

- Rows fade and shift 4px on insert or removal over `motion-normal` (200ms) with `ease-standard`; no layout animation runs continuously.
- Sorting reorders rows on the next frame without animating positions, while the sort arrow rotates 180deg over `motion-fast` (120ms).
- Row hover and focus use a `motion-fast` (120ms) background transition from `theme-surface` to `theme-surface-muted`.
- Loading uses the Skeleton shimmer; it is decorative and is paused or removed under `prefers-reduced-motion`.
- Selection tint and checkbox changes use `motion-fast` (120ms); reduced motion keeps an instant state change with no transition.
- Layout: `stacked` and `scroll` switch instantly at the breakpoint with no cross-fade; stacked cards reuse the same row insert/remove transition over `motion-normal` (200ms).

## Component a11y documentation

Table carries real tabular data, so semantics and keyboard order matter more than styling.

- Prefer a native `<table>` with `<caption>`, `<thead>`, `<th scope="col">`, and `<tbody>`. Use `role="grid"` only when cells are focusable or editable.
- Every sortable header is a button inside `th` and exposes `aria-sort="ascending|descending|none"`.
- The table needs an accessible name via a visible `caption` or `aria-label`; do not rely on the page heading alone.
- Selection checkboxes have accessible names that include the row identity, such as "Select Northwind Labs"; the header checkbox is labelled "Select all rows".
- Row actions are real buttons with an accessible name, not an unlabelled icon.
- Status is never colour alone: the badge always includes a text label, and selected rows keep a visible control.
- Keyboard order follows the visual order; arrow-key cell navigation is added only with `role="grid"` and a roving tabindex.
- Focus uses the 2px `primary-500` ring and stays visible on header, selection, and action controls.
- Stacked layout keeps table semantics: the presentation changes with CSS only, so each card remains a row of the same table and the visible label on every pair doubles as its column header association.
- Respect `prefers-reduced-motion`; skeleton shimmer and row transitions collapse to an instant state change.
