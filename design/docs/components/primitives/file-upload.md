# File upload component

A control for selecting one or more files by browsing or drag and drop. Covers dropzone and compact trigger layouts, the selected file list, upload progress, and rejection errors. Image upload is its own component. The Pencil documentation frame is `File upload component` in `pencil/components.lib.pen`.

## Default component

A dropzone with `radius-lg`, a 1px `theme-border` on a `theme-surface` fill, a `neutral-400` upload icon, a 14px title, and a 12px hint. Dragover switches the border and fill to `primary`; an error switches to `danger-500` and adds a message below; disabled mutes the surface.

## Component variants

Variants are grouped into type, size, state, and file list.

### Type

- **dropzone** (default) — large drag-and-drop target for document uploads.
- **compact** — inline trigger with the chosen filename; use in dense forms.

### Size

Sizes set the dropzone height, icon, and text scale.

- **sm** — 108px tall, 24px icon, 13px title.
- **default** — 148px tall, 28px icon, 14px title.
- **lg** — 188px tall, 32px icon, 16px title.

### State

- **default** — `theme-border` on `theme-surface`.
- **dragover** — `primary-500` border with a `primary-50` fill while dragging.
- **focus** — 2px `theme-focus` ring.
- **error** — `danger-500` border plus the `error` message below with a `circle-alert` icon (for example `"File must be under 10 MB"`).
- **disabled** — muted `theme-surface-muted` surface with muted icon and text; not interactive.

### File list

Selected files appear below the control: an icon, name and size, a remove action, and progress while uploading. Rejected files show the reason and a retry.

- **done** — name and size with a remove action.
- **uploading** — a progress bar plus a percentage and a remove action.
- **error** — the rejection reason in `danger` with a retry and a remove action.

## Component properties documentation

File upload wraps a native `<input type="file">`. Drag and drop is an enhancement on top of the browse path; `accept` and size limits must also be described in text.

| Property | Values | Default | Description |
| --- | --- | --- | --- |
| `variant` | dropzone \| compact | dropzone | Large drop target or an inline trigger with the filename. |
| `size` | sm \| default \| lg | default | Dropzone height, icon, and text scale. |
| `accept` | string | - | Comma list of MIME types or extensions. Also describe it in text. |
| `multiple` | boolean | false | Allow selecting more than one file. |
| `maxSize` | number | - | Maximum bytes per file; larger files are rejected. |
| `maxFiles` | number | - | Maximum number of files; extra files are rejected. |
| `value` | File[] | [] | Controlled selected files. |
| `defaultValue` | File[] | [] | Uncontrolled initial files. |
| `label` | string | - | Visible label; also the control's accessible name. |
| `description` | string | - | Helper text linked with `aria-describedby`; state the accepted types and size. |
| `error` | string | - | Rejection message shown below. Sets `aria-invalid` and links the message. |
| `name` | string | - | Form field name. |
| `required` | boolean | false | At least one file must be chosen. |
| `disabled` | boolean | false | Native disabled. |
| `uploading` | boolean | false | Shows per-file progress and `aria-busy` while uploads run. |
| `onFilesChange` | function | - | Called with the accepted files after add or remove. |
| `onReject` | function | - | Called with a rejected file and the reason (type, size, or count). |

## Component motion documentation

Motion reports drag, progress, and results without blocking the upload.

- The dragover highlight transitions its border and fill over `motion-fast` (120ms) with `ease-standard`.
- An accepted file row enters with a short fade and upward slide over `motion-normal` (200ms).
- Progress bar width animates over `motion-fast`, but the numeric percentage must update too, so progress is never motion-only.
- Rejection and success messages fade in over `motion-normal` and must not shift the control abruptly.
- Reduced motion: drops and messages appear immediately with an opacity change and no slide.

## Component a11y documentation

The native file input is the source of truth; drag and drop is an enhancement over the browse path.

- Use a native `<input type="file">` (visually hidden) paired with a visible label or button that is the accessible name; clicking it opens the picker.
- Keyboard: the trigger is focusable and opens the picker with Enter or Space; the file list is reachable by keyboard.
- Never rely on drag and drop alone; always provide the browse control as the primary path.
- Announce results politely (`aria-live="polite"`): files added, files rejected and why, and progress milestones.
- The file list is a real list (`<ul>`); each remove and retry is a button with an accessible name such as "Remove career-reflection.pdf".
- Upload progress uses `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and a text alternative.
- State the accepted types and size limit in the description text, not only through the `accept` filter.
- Errors set `aria-invalid` and link the message; never communicate rejection by color alone.
- Disabled uses the native disabled attribute and removes the control from the tab order.