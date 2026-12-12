# ui-principles

A Claude Code plugin that turns interface-design literature into rules you can measure: Gestalt grouping, CRAP, WCAG 2.2 contrast and target size, 8pt grids, vertical rhythm, optical alignment, and research on first impressions, aesthetics and emotion (Lindgaard, Tractinsky, Reinecke, Tuch, Norman, VisAWI, NN/g).

- **`ui-design` skill** loads on its own when Claude designs or implements a UI. It designs from tokens and grids, then verifies by rendering in a headless browser and measuring with `getBoundingClientRect` and `getComputedStyle`.
- **`/ui-principles:evaluate <url|file|screenshot>`** audits a page and returns findings ranked by severity, each with the principle and citation, the measured evidence, and the fix. It does not edit code.

## Install

```
/plugin marketplace add /home/sebastiao/Projects/ui-principles
/plugin install ui-principles@ui-principles
```

## Requirements

- A Playwright or browser MCP for DOM measurement (screenshots alone still get the pixel checks).
- `uv` for `image_metrics.py` (pulls `numpy` and `pillow` on demand). Without it, the evaluation falls back to CSS filters.

## Layout

```
skills/ui-design/SKILL.md                 design workflow
skills/ui-design/references/principles.md rules, thresholds, citations
skills/ui-design/references/checklist.md  measured and perceived checks
skills/ui-design/references/bibliography.md
skills/ui-design/scripts/measure.js       DOM measurements for a browser evaluate tool
skills/ui-design/scripts/image_metrics.py screenshot metrics and squint/greyscale views
skills/evaluate/SKILL.md                  the evaluate command
```
