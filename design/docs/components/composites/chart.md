# Chart Component

Data visualization card for career metrics — application funnel, skill radar, and progress over time — with accessible text summaries and high-contrast palettes.

## Default Component

A metric card titled "Aplicações por semana" with a bar chart inside a Card container. Four bars represent weekly application counts, y-axis labels on the left, and a tooltip appears on hover showing the exact value. The chart uses the primary color family with a high-contrast palette.

### Preview

A Card container with:
- Title: "Aplicações por semana"
- Subtitle: "Últimas 4 semanas"
- Bar chart with 4 bars (Sem 1: 12, Sem 2: 18, Sem 3: 8, Sem 4: 15)
- Y-axis labels (0, 5, 10, 15, 20)
- Tooltip on hover showing exact value and label

## Component Variants

Type changes the chart visualization: bar (default), line, or area. Size sets the container dimensions: sm, md, lg. State covers default, loading (Skeleton), empty (Empty), and tooltip hover. Mutually exclusive types and states are shown separately.

### Type

#### bar (default)
Categorical comparison with vertical bars. Best for discrete categories like weekly applications, funnel stages, or skill levels.

#### line
Trend visualization with connected points. Best for continuous data over time like progress trends, skill growth curves, or application velocity.

#### area
Volume emphasis with filled area under the line. Best for cumulative metrics like total applications over time, accumulated learning hours, or pipeline value.

### Size

Size sets the container width and internal density. sm fits narrow sidebars, md is the default for dashboard grids, lg spans full-width sections. Chart elements scale proportionally.

- **sm**: 200px width, 80px chart height — compact sidebar charts
- **md (default)**: 300px width, 120px chart height — standard dashboard cards
- **lg**: 440px width, 160px chart height — full-width section charts

### State

#### default
Chart displays normally with data bars, axes, and labels. Tooltip available on hover/focus.

#### loading
Skeleton placeholders replace the chart area. Title skeleton + 4 bar skeletons. ARIA-busy and aria-live announce loading state.

#### empty
Empty state illustration with "Nenhum dado disponível" message and CTA to start applying. Uses Empty component pattern.

#### tooltip hover
Hover/focus on a data point shows a callout with exact value and label (e.g., "Sem 2 — 18 aplicações"). Keyboard accessible via tabindex on chart area.

## Component Properties Documentation

Chart is a composite data visualization card. It wraps a reusable chart primitive inside a Card, adding a title, optional subtitle, and a text summary for accessibility. The type, size, and state props control the inner visualization; the Card provides the container chrome.

| Property | Values | Default | Description |
|----------|--------|---------|-------------|
| type | `"bar" \| "line" \| "area"` | bar | Chart visualization type. Bar for categorical comparison, line for trends, area for volume emphasis. |
| size | `"sm" \| "md" \| "lg"` | md | Container size. sm for sidebars, md for dashboard grids, lg for full-width sections. |
| state | `"default" \| "loading" \| "empty"` | default | Data state. Loading shows Skeleton bars; empty shows Empty component with illustration. |
| title | string | — | Card title text. Required for accessibility; becomes the chart's accessible name. |
| subtitle | string | — | Optional secondary text below the title, e.g., time range or filter context. |
| data | number[] | [] | Array of numeric values for the chart. Bar/area: one value per category. Line: sequential points. |
| labels | string[] | [] | Category labels for the x-axis. Must match data length. Used in tooltips and a11y table. |
| yAxisLabel | string | — | Optional label for the y-axis (e.g., "Aplicações"). Shown on the left of the chart. |
| showTooltip | boolean | true | Enable hover/focus tooltip with exact value and label. |
| summary | string | auto | Text summary for screen readers. Auto-generated from data if omitted; provide custom for complex charts. |
| color | `"primary" \| "secondary" \| "success" \| "warning" \| "danger"` | primary | Semantic color family for the chart. Use secondary for comparison, success/warning/danger for status. |

## Component Motion Documentation

Chart motion is data-driven and purposeful. Bars grow from zero on mount with a stagger; lines draw their path; areas fill progressively. All motion respects prefers-reduced-motion.

- **Bar chart**: each bar animates height from 0 to value over 400ms with an 80ms stagger between bars (ease-standard). Total sequence ≤ 640ms for 4 bars.
- **Line chart**: stroke-dashoffset animates from full length to 0 over 600ms (ease-standard), drawing the line progressively.
- **Area chart**: combines line draw (600ms) followed by area fill opacity fade-in (300ms, ease-standard).
- **Tooltip**: fades in over 120ms (motion-fast) with a 4px shift toward the data point; fades out on leave.
- **Loading**: Skeleton shimmer runs on a 1.5s loop (scripts/skeleton-shimmer.glsl); pauses under reduced motion.
- **Reduced motion (prefers-reduced-motion)**: all animations disabled — bars, lines, and areas appear at final state immediately; tooltip appears without transition; Skeleton shows static base color.

## Component A11y Documentation

Chart communicates data through multiple channels — visual, textual, and structural — so that screen readers, keyboard users, and color-blind users all receive equivalent information. The Card provides the accessible name; the summary provides the data narrative.

- Chart is wrapped in a `<figure>` with the title as `<figcaption>` — this provides the accessible name and context for the visualization.
- A visually hidden text summary (or an aria-describedby target) conveys the data narrative: trend direction, totals, notable peaks, and comparisons. The summary prop overrides the auto-generated version.
- Data points are never identified by color alone. Tooltip and data table use labels, values, and patterns (bar/line/area) as redundant signals.
- High-contrast palette: primary-600 on theme-surface meets WCAG AA for non-text contrast (3:1). Text labels use theme-text-primary/secondary (4.5:1).
- Keyboard navigation: the chart card is not a tab stop itself. Tooltip triggers on focus of the chart area (tabindex=0) and on hover. Arrow keys can step through data points when focused.
- Loading state: Skeleton has aria-busy=true and aria-live=polite on the container; screen readers announce "Carregando gráfico de aplicações por semana".
- Empty state: Empty component uses role=status with a descriptive message; the illustration is aria-hidden.
- Responsive: on small viewports the chart switches to a scrollable horizontal layout; the text summary remains visible and is never clipped.
- Color-blind safety: the default primary palette is blue-based (deuteranopia/protanopia safe). When color prop changes to success/warning/danger, those palettes are also validated for CVD safety.
- Data table alternative: a visually hidden `<table>` with the same labels and values is provided for screen readers who prefer tabular navigation over the summary text.