# Timeline component

A vertical sequence of events connected by a line with status markers, used to show progress through a process such as a job application.

## Default component

A vertical list of four steps — Aplicação enviada, Entrevista, Teste técnico, Proposta — connected by a 2px line. Markers read by shape as well as color: a filled primary-600 marker with a check for complete, a primary-600 brand ring for the active step, and a hollow muted marker for upcoming. Every item shows a title, a text status, and an optional timestamp or description.

Example:

- Aplicação enviada — 12 out 2026 — Concluído
- Entrevista — 14 out 2026 — Concluído
- Teste técnico — Em andamento — Desafio prático de 4 horas; envie o repositório e uma nota de até 200 palavras até 21 out 2026.
- Proposta — Pendente

The preview scene shows the timeline inside a process panel ("Processo seletivo · Analista de Dados Jr.") with an active item expanded into rich content (Prazo, Responsável, Formato).

## Component variants

Orientation sets the flow direction, size sets the spacing density, and state shows each per-item marker plus the timestamp and description content examples. Keep one orientation and one size per sequence.

- **Orientation** — vertical (default), horizontal.
- **Size** — default, sm (compact spacing). Size tokens are sm/md/lg — never a bare `s`.
- **State** — complete, active, upcoming, error; plus content examples: with timestamp, with description (rich content).

## Component properties documentation

Timeline is an ordered list of events with a marker per item. Set orientation, size, and per-item state and content through the documented properties.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| orientation | vertical \| horizontal | vertical | Direction the sequence flows. Use vertical when items carry descriptions or the container is narrow. |
| size | default \| sm | default | Item spacing and marker size. sm is the compact density — never a bare s. |
| state | complete \| active \| upcoming \| error | upcoming | Per-item status. Sets the marker shape, the connector color, and the visible text status. |
| title | string | - | Visible item label. Required for every item and read by assistive technology. |
| timestamp | string | - | Optional date or time shown at the end of the title row. |
| description | string | - | Optional supporting text below the status (rich content). Wraps within the item width. |
| icon | lucide icon name | - | Optional marker icon. Always paired with the text status; hidden from assistive technology. |
| aria-label | string | "Timeline" | Accessible name for the ordered list, for example the process name. |

## Component motion documentation

The timeline stays calm: only the active marker pulses gently. Every other change settles in place without moving the layout.

- Active marker: a gentle pulse loop of 1600ms with ease-standard — the brand ring breathes between 100% and 55% opacity. The marker never moves and never changes size.
- State change: when an item becomes complete, the marker fills and the check fades in over motion-normal (200ms) with ease-standard.
- Connector: the segment below a newly completed item transitions to primary-600 over motion-normal (200ms). No connector slides or stretches.
- New items: appear with an opacity-only transition over motion-slow (300ms). Content never slides in from the side and never staggers line by line.
- Reduced motion: with prefers-reduced-motion the pulse is removed and the active marker is static; state changes apply immediately.

## Component a11y documentation

Timeline reports a sequence of events in order. It is an ordered list, and every status must be readable without relying on color.

- Render the sequence as an ordered list (ol/li); each event is an li in chronological order. Never rebuild it from divs.
- Every item carries a visible text status — Concluído, Em andamento, Pendente, Erro — so state is never communicated by color alone.
- The connecting line is decorative: hide it from assistive technology, because the list order already conveys the sequence.
- Mark the active item with aria-current="step" and give the list an accessible name, for example aria-label="Processo seletivo".
- Marker icons and check glyphs are decorative (aria-hidden); the visible status text is the accessible signal.
- Timestamps use `<time>` with a machine-readable datetime; the description stays inside its list item content.
- Keep text and marker contrast at WCAG 2.1 AA in both light and dark themes; status words keep every state readable without the marker color.
