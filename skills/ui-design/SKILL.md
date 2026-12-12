---
name: ui-design
description: Evidence-based interface design rules (Gestalt, CRAP, WCAG 2.2, 8pt grids, vertical rhythm, optical alignment, first-impression and aesthetics research) with measurable criteria. Use when designing, implementing or restyling any UI - HTML, CSS, templates, components, design tokens or layouts.
---

# UI design

Design from tokens and grids first; verify by rendering and measuring, never by eyeballing. Looking good does not prove anything is correct (aesthetic-usability effect), so measured checks come before aesthetic judgement.

## 1. Design from the system

- Take every spacing, size, radius, colour and shadow from the project's tokens. If none exist, define them first: a 4/8px spacing scale, a modular type scale (<= 6 sizes, <= 3 weights), a palette of neutrals + 1 brand + 1 action + semantic colours, <= 3 radii and <= 3 shadows.
- Place everything on the column grid and the baseline unit. Never write a one-off value to fix a misalignment; fix the structure.
- Group by proximity and common region: the gap between groups is at least 1.5x the gap inside them; a label sits closer to its input than to the previous field.
- Meet WCAG 2.2 while designing: text 4.5:1 (large 3:1), UI parts 3:1, targets >= 24x24px (44 for primary or touch).
- Match the layout to its category's conventions; spend originality on content and brand. On stress or risk screens, one primary action and no decoration.

Rules, thresholds and citations: `references/principles.md`.

## 2. Verify by rendering

1. Render the page in a headless browser (any Playwright or browser MCP). Serve local files over `http://127.0.0.1` when `file:` is blocked.
2. Give the contents of `${CLAUDE_SKILL_DIR}/scripts/measure.js` as the function of the browser's evaluate tool. It returns violations (contrast, target size, off-centre children, near-alignments, off-scale spacing, rhythm, form spacing) and inventories (font sizes, weights, families, colours, radii, shadows), all from `getBoundingClientRect` and `getComputedStyle`. When the project's tokens differ from the defaults, use `() => (<script>)([...spacing tokens], baseline)`.
3. Screenshot the page and run `uv run ${CLAUDE_SKILL_DIR}/scripts/image_metrics.py <png> --views <dir>` for colourfulness, complexity, whitespace and balance, plus squint, greyscale and thumbnail renderings to inspect.
4. Walk `references/checklist.md`: section A (measured) before section B (perceived). Fix and re-measure until section A passes.

Full references and free links: `references/bibliography.md`. For a standalone audit of an existing page, use `/ui-principles:evaluate`.
