---
name: evaluate
description: Audit a rendered UI against measurable design principles and return a ranked findings list with evidence and citations.
argument-hint: "<url|file|screenshot>"
arguments: [target]
disable-model-invocation: true
---

# Evaluate $target

Audit only. Do not edit the evaluated code unless the user asks.

Criteria, IDs and citations: `${CLAUDE_PLUGIN_ROOT}/skills/ui-design/references/principles.md`. Procedure: `${CLAUDE_PLUGIN_ROOT}/skills/ui-design/references/checklist.md`. Scripts: `${CLAUDE_PLUGIN_ROOT}/skills/ui-design/scripts/`.

## 1. Open the target

- URL: open it with any available Playwright or browser MCP at a 1440px-wide viewport.
- HTML file or template: serve its directory with `python3 -m http.server --bind 127.0.0.1 <free port>` and open it over HTTP, since browsers often block `file:`. Render templates with the project's dev server when they need data.
- Screenshot: there is no DOM; skip step 2 and mark DOM-only checks "not measurable".
- No browser MCP: say so in one line and evaluate what the screenshot or source allows.

## 2. Measure the DOM

Give the contents of `measure.js` as the function of the browser's evaluate tool. If the project defines spacing tokens, supply them: `() => (<script>)([...tokens], baseline)`. Record every violation and inventory count.

## 3. Measure the pixels

Take a full-page screenshot, then run `uv run ${CLAUDE_PLUGIN_ROOT}/skills/ui-design/scripts/image_metrics.py <png> --views <dir>`. Without `uv`, apply `filter: blur(10px)` and `filter: grayscale(1)` to the root element and screenshot each state instead.

## 4. Look

Inspect the screenshot, `squint.png`, `greyscale.png` and `thumbnail.png`, and walk checklist section B: first impression, single focal point, type levels under blur, hierarchy without hue, prototypicality, VisAWI facets, context. Do this after step 2, so that appearance cannot excuse measured defects.

## 5. Report

A table ranked by severity (Nielsen's 0-4 scale; drop 0), then by how many elements are affected:

| # | Severity | Principle (ID, citation) | Evidence | Fix |
|---|---|---|---|---|

- Evidence is measured numbers with a selector or screenshot location: `p.note 2.9:1 vs 4.5:1`, `div.card top edges 2px apart`, `11 font sizes (limit 6)`.
- Fix is concrete: the token, value or structural change.
- WCAG failures are at least severity 3.
- Close with one line per Norman level and the 3 reaction words the screenshot suggests. Then stop.
