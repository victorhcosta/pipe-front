# Motion Guidelines

Motion communicates state, hierarchy, and continuity. It must never be required to understand content.

- Fast, 120ms: hover, focus emphasis, and press feedback.
- Normal, 200ms: toggles, validation feedback, and progress changes.
- Slow, 300ms: dialogs, accordions, and other layout-affecting transitions.
- Use `ease-standard` for ordinary state changes.
- Respect `prefers-reduced-motion`; replace movement with an immediate state change or opacity-only transition.
- Do not animate layout continuously, flashing colors, or essential text.
- Keep loading indicators visually subtle and provide a non-visual status.

Code on Canvas is appropriate for parameterized or repeated visuals such as Spinner, Progress, and Accordion state previews. These scripts preview parameterized states; runtime animation belongs to the implementation layer and must respect reduced motion. Static components should not receive scripts merely for decoration.

The same guidelines must appear in the Pencil documentation frame named `Motion Guidelines`.
