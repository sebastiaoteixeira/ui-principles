# Visual QA checklist

Run section A (measured) before section B (perceived), so that a good-looking screen cannot hide defects (F2). Every item is checkable on a screenshot or measurable on the rendered DOM. `scripts/measure.js` collects the A-items marked [m]; `scripts/image_metrics.py` computes the B-items marked [i]. The ID in brackets at the end of each item is the principle in `principles.md`.

## A. Technical visual QA

1. [m] Centre lines: an icon or single child inside a button or badge has its bounding-box centre within 1px of the container centre on both axes, unless the offset is a documented optical correction. (O1)
2. [m] Near-alignments: no two sibling edges or centre lines are 0.5-3px apart. (C3)
3. One alignment axis per edge: within a region every left edge sits on the same column axis, and centred and left-aligned text are not mixed in one group. Count distinct left axes per region; target = grid columns used. (C3)
4. [m] Spacing scale: every margin, padding, gap and sibling distance is a scale token; list each off-scale value with its selector. (S1)
5. [m] Vertical rhythm: every line-height and vertical spacing value mod 4px = 0. (S2)
6. [m] Form spacing: label-to-input gap <= 1/3 of the inter-field gap. (S3)
7. Proximity ratio: gap between groups / gap inside a group >= 1.5; a heading's gap above > its gap below. (G1)
8. [m] Type: distinct font sizes <= 6, weights <= 3, families <= 2, all from the type scale; adjacent levels differ by a size ratio >= 1.2 or a weight step >= 200. (T1, C1)
9. [m] Colour: distinct computed colours cluster to palette tokens; non-neutral hues <= 1 brand + 1 action + 4 semantic. (K3)
10. [m] Radii and shadows: distinct non-zero border radii <= 3, distinct shadows <= 3. (C2)
11. [m] Text contrast: >= 4.5:1, or >= 3:1 for text >= 24px or >= 18.66px bold, against the composited background. Text over images is measured on the screenshot. (K1)
12. Non-text contrast: input borders, meaningful icons, state and focus indicators >= 3:1 against adjacent colours. (K2)
13. [m] Target size: every interactive box >= 24x24px, or its 24px centred circle overlaps no other target; primary and touch actions >= 44x44px. Inline links in running text are exempt. (A1)
14. Optical alignment: button text has equal gaps from cap height to top and from baseline to bottom (within 1px); asymmetric icons are shifted towards their visual mass. (O1)
15. Component consistency: each component type shows only its designed variants across screens. (C2)
16. Heuristic review: every Nielsen-heuristic issue anchored to an element and rated 0-4; none >= 3. (H1)

## B. Aesthetic and emotional evaluation

1. First impression: view the screenshot as a 1/8 thumbnail. Can the category of the page and its primary action be named? Is the valence positive? (F1)
2. Squint: at Gaussian blur sigma 8-12px (1440px width) exactly one dominant focal point remains, and it is the primary action or information; groups read as separate blocks. (G3)
3. Type blur: in the blurred capture adjacent type levels are distinct blobs of size and density. (C1)
4. Greyscale: hierarchy, primary action and every state survive without hue; luminance ratio between states >= 3:1. (K4)
5. [i] Colourfulness: Hasler-Susstrunk M within the audience band (professional software: about 15-33); accent area < 10%. (K3)
6. [i] Complexity: PNG bytes per megapixel, edge density and quadtree leaves within the low-to-moderate band of same-category references, and not rising between versions. (F3)
7. [i] Whitespace: background-pixel ratio does not fall between versions. (F5)
8. [i] Balance: visual-weight centroid within 5% of the width from the intended axis. (F5)
9. Prototypicality: logo, navigation, search, primary action and account sit where same-category references put them. (F4)
10. VisAWI: rate Simplicity, Diversity, Colorfulness, Craftsmanship 1-7; mean >= 5, none < 4. (F6)
11. Reaction words: pick 5 Product Reaction Card words for the screenshot; >= 50% match the 3-5 target words; no negative word recurs. (E3)
12. Context: a stress or risk screen has one primary action, no decorative animation, unambiguous status colour and wording. (E2)
13. Norman: one sentence each for visceral, behavioural and reflective; all consistent with the target words. (E1)
