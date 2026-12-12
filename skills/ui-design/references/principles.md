# Principles

Each rule has an ID used by the checklist and by evaluation findings. Format: rule, measurable criterion, source. Full references are in `bibliography.md`.

## Structure and grouping

**G1 Proximity.** Related items sit closer to each other than to anything else.
Criterion: gap between groups / gap inside a group >= 1.5 (target 2). A heading sits closer to the content it introduces than to the block above it.
Source: Wagemans et al. 2012a, doi:10.1037/a0029333; Williams 2014; Latin 2018.

**G2 Common region and similarity.** Members of a group share a background, border or attribute set; non-members differ in at least one of them.
Criterion: within a group, font, colour, radius and padding signatures are identical; a group boundary is marked by a spacing step or a region change.
Source: Wagemans et al. 2012a, doi:10.1037/a0029333.

**G3 Global precedence.** The overall layout reads before the details.
Criterion: at Gaussian blur sigma 8-12px (1440px-wide capture) the groups are still distinct blocks and one focal point remains.
Source: Wagemans et al. 2012b, doi:10.1037/a0029334.

## CRAP (proximity is G1)

**C1 Contrast.** If two elements are not the same, make them clearly different.
Criterion: adjacent type levels differ by a size ratio >= 1.2 or a weight step >= 200; two levels that merge under blur are a defect.
Source: Williams 2014.

**C2 Repetition.** Reuse the same visual decisions everywhere.
Criterion: each component type has only its designed variants; distinct border radii <= 3; distinct shadows <= 3; every value maps to a token.
Source: Williams 2014; Nielsen 1994 (H4 consistency and standards).

**C3 Alignment.** Nothing is placed arbitrarily; every element shares an edge or centre line with another.
Criterion: per region, edges cluster on the grid's column axes; no two parallel edges or centre lines are 1-3px apart (near-alignments are always errors); one alignment axis per edge; centred and left-aligned text are not mixed inside one group.
Source: Williams 2014; IBM Carbon 2x Grid.

## Grid, spacing and rhythm

**S1 Spacing scale.** All dimensions come from one scale on a 4/8px base.
Criterion: every margin, padding, gap and sibling distance is a member of the token set (for example 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160).
Source: Dahl c. 2016; IBM Carbon Spacing; Atlassian Spacing.

**S2 Vertical rhythm.** Line heights and vertical spacing are multiples of a baseline unit.
Criterion: every line-height and vertical margin/padding mod 4px (or the chosen unit) = 0.
Source: Rutter 2006; Dahl c. 2016.

**S3 Form spacing.** A label belongs to its input more than to the previous field.
Criterion: label-to-input gap <= 1/3 of the gap between fields.
Source: Wagemans et al. 2012a (proximity); Williams 2014.

## Typography

**T1 Type scale.** Sizes follow a modular scale with a constant step ratio.
Criterion: <= 6 distinct font sizes and <= 3 weights on a screen, all from the scale; line length 45-75 characters; space above a heading > space below.
Source: Latin 2018; Williams 2014.

## Colour and contrast

**K1 Text contrast.** WCAG 2.2 SC 1.4.3 (AA).
Criterion: >= 4.5:1 for normal text; >= 3:1 for large text (>= 24px, or >= 18.66px bold), against the effective composited background. AAA (1.4.6): 7:1 and 4.5:1.
Source: W3C 2023, https://www.w3.org/TR/WCAG22/#contrast-minimum.

**K2 Non-text contrast.** WCAG 2.2 SC 1.4.11 (AA).
Criterion: input borders, meaningful icons, state indicators and focus indicators >= 3:1 against adjacent colours.
Source: W3C 2023, https://www.w3.org/TR/WCAG22/#non-text-contrast.

**K3 Restrained palette.** Colour encodes meaning, not decoration.
Criterion: every colour maps to a palette token (cluster at deltaE2000 < 2); non-neutral hues: 1 brand, 1 action, 3-4 semantic; accent covers < 10% of the area; Hasler-Susstrunk colourfulness low to moderate for professional software (about 15-33).
Source: Reinecke et al. 2013, doi:10.1145/2470654.2481281; Reinecke and Gajos 2014, doi:10.1145/2556288.2557052.

**K4 Hue independence.** No state is told apart by hue alone.
Criterion: in greyscale the hierarchy and every state still read; luminance ratio between states >= 3:1.
Source: W3C 2023 (SC 1.4.1, 1.4.11); Williams 2014.

## Interaction targets

**A1 Target size.** WCAG 2.2 SC 2.5.8 (AA).
Criterion: every clickable box >= 24x24 CSS px, or a 24px circle centred on it intersects no other target or circle; primary and touch actions >= 44x44 (SC 2.5.5, AAA).
Source: W3C 2023, https://www.w3.org/TR/WCAG22/#target-size-minimum.

## Optical alignment

**O1 Optical centring.** Geometry is corrected for perceived mass.
Criterion: icon ink centroid within 1px of its container centre, except documented offsets for asymmetric shapes (a play triangle shifts towards its point); button text centred on cap height, top and bottom gaps equal within 1px; round shapes next to square ones 2-5% larger.
Source: Marvel c. 2016.

## First impression and aesthetics

**F1 50 ms judgement.** Visual appeal is judged in about 50 ms from low-level properties, and that judgement colours later views on usability and trust.
Criterion: on a blurred thumbnail the page category and the primary action can be identified; valence is positive.
Source: Lindgaard et al. 2006, doi:10.1080/01449290500330448.

**F2 Aesthetic-usability effect.** Perceived beauty predicts perceived usability, before and after use, and masks defects.
Criterion: run measured checks before any aesthetic judgement; never accept a defect because the screen looks good.
Source: Kurosu and Kashimura 1995, doi:10.1145/223355.223680; Tractinsky et al. 2000, doi:10.1016/S0953-5438(00)00031-X; Moran 2017 (NN/g).

**F3 Low complexity.** Appeal peaks at low to moderate visual complexity.
Criterion: compressed PNG size per megapixel, quadtree leaf count, edge density, number of text groups and image areas sit in the low-to-moderate band of same-category references and do not grow between versions without reason.
Source: Reinecke et al. 2013, doi:10.1145/2470654.2481281; Tuch et al. 2012, doi:10.1016/j.ijhcs.2012.06.003; Rosenholtz et al. 2007, doi:10.1167/7.2.17.

**F4 Prototypicality.** Layouts that match their category are liked more and sooner.
Criterion: logo, main navigation, search, primary action and account sit where 5-10 same-category references put them; originality lives in content and brand.
Source: Tuch et al. 2012, doi:10.1016/j.ijhcs.2012.06.003.

**F5 Classical before expressive.** Classical aesthetics (clean, clear, symmetric, ordered) are measurable and come first; expressive aesthetics are a deliberate brand choice.
Criterion: visual-weight centroid within 5% of the width from the intended axis; whitespace ratio does not drop between versions.
Source: Lavie and Tractinsky 2004, doi:10.1016/j.ijhcs.2003.09.002.

**F6 VisAWI facets.** Judge Simplicity, Diversity, Colorfulness and Craftsmanship separately.
Criterion: each facet rated 1-7 on the screenshot; mean >= 5, none < 4. Low Craftsmanship points back to the technical checks.
Source: Moshagen and Thielsch 2010, doi:10.1016/j.ijhcs.2010.05.006.

## Emotion and context

**E1 Norman's three levels.** Design the visceral (appearance), behavioural (use) and reflective (meaning) levels together.
Criterion: one sentence per level for each screen, all three consistent with the target words (E3).
Source: Norman 2004; Norman 2002, doi:10.1145/543434.543435.

**E2 Context sets the register.** Stress narrows attention; relaxed use tolerates expression.
Criterion: on stress or risk screens: one primary action, no decorative animation, unambiguous status colour and wording.
Source: Norman 2002, doi:10.1145/543434.543435; Lavie and Tractinsky 2004.

**E3 Target words.** Fix 3-5 Product Reaction Card words before designing.
Criterion: words chosen independently from the screenshot overlap the targets by >= 50%; no negative word recurs.
Source: Benedek and Miner 2002; Moran 2016 (NN/g).

## Heuristics

**H1 Nielsen's heuristics.** Inspect against the 10 heuristics; rate severity 0-4 (frequency, impact, persistence).
Criterion: no severity 3 or 4 issue; every issue is anchored to a visible element.
Source: Nielsen 1994, rev. 2024, https://www.nngroup.com/articles/ten-usability-heuristics/; NN/g, https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/.
