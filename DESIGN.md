---
name: Majd Yasin
description: A bilingual Arabic–Latin type specimen sheet of one person's name and record.
colors:
  paper: "#f6ebe8"
  ink: "#1f1311"
  ink-muted: "#6b4f49"
  signal-red: "#c8231a"
  on-red: "#fff4ef"
typography:
  display:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 12.5vw, 12.5rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  display-arabic:
    fontFamily: "Reem Kufi, Readex Pro, sans-serif"
    fontSize: "clamp(4.5rem, 12.5vw, 12.5rem)"
    fontWeight: 700
    lineHeight: 0.92
  headline:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8vw, 7rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  figure:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 300
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  index-title:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 3.2vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  lede:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.8vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"tnum\""
  label:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
  caption:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
rounded:
  none: "0px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  strip: "3.5rem"
  section: "clamp(4rem, 9vw, 7.5rem)"
  column-gap: "clamp(1.5rem, 4vw, 4rem)"
components:
  button-primary:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.on-red}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "1.05rem 1.75rem"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-red}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "1.05rem 1.75rem"
  strip-nav:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "{spacing.strip}"
    padding: "0 {spacing.gutter}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.9rem 1rem"
  section-opener:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.on-red}"
    typography: "{typography.headline}"
    padding: "clamp(2.5rem, 5vw, 4rem) {spacing.gutter} clamp(2rem, 3.5vw, 2.75rem)"
  contact-block:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.on-red}"
    padding: "clamp(3.5rem, 7vw, 6rem) {spacing.gutter}"
---

# Design System: Majd Yasin

## Overview

**Creative North Star: "The Specimen Sheet"**

Majd is the typeface. Every surface is set like a foundry specimen: his name shown in two scripts on shared baselines, his record set as specimen entries with one decisive figure each, his projects as a numbered index, his skills as a character set. The page is warm rose-white paper with warm near-black ink, and one committed signal red that owns whole panels (the Arabic half of the name sheet, every section opener, the contact block) instead of decorating small things.

Typography carries the whole system. There are no cards, no shadows, no icon tiles, no gradients. Structure comes from hairline ink rules, dashed baseline guides that run past the panel edges, and tiny set labels that name the guide they sit on. State is shown by weight: a figure or title moves from light or regular to 700 and turns red when its row is lit, one thing at a time.

The world refuses the dark developer portfolio with a skills-icon grid and the white "Hi, I'm" hero.

**Key Characteristics:**
- Bilingual: Latin in Readex Pro, Arabic in Reem Kufi, set at matching size on shared baselines.
- Red is a surface, never a sprinkle: it fills panels or marks the one lit item.
- Weight is state: hover and current are expressed by the variable weight axis, not colour washes or underlines alone.
- Square everything: zero radius, 1.5px ink rules, hairline row dividers.
- Dashed baseline guides drawn on load, then still.

## Colors

A two-ink print palette on warm paper: ink for text and structure, one signal red for panels and the lit item.

### Primary
- **Signal Red** (#c8231a): Fills the Arabic name panel, every section opener, and the contact block; the primary button; the lit figure or index title on hover; timeline dates, text links, selection highlight, and scrollbar thumb. Body text on paper in red passes AA (4.84:1).
- **On-Red** (#fff4ef): The only text colour on red panels, including captions and focus outlines there (5.24:1 on red).

### Neutral
- **Paper** (#f6ebe8): Page ground, strip nav ground, and form field fill (also inside the red contact block).
- **Ink** (#1f1311): Body text, 1.5px structural rules, image frames, the secondary (form) button, skip link, focus outline on paper.
- **Ink Muted** (#6b4f49): Meta lines, tags, captions, dt labels, footer (6.33:1 on paper).
- Hairline dividers are ink mixed into transparent: 25% for row dividers, 18% for nested list rows; on red, on-red at 45%.

### Named Rules
**The Panel Rule.** Red appears as a full-bleed panel or as the single lit item; never as a tinted card, badge, or border accent.

**The No Ink-on-Red Rule.** Text on red is always on-red (#fff4ef); ink on red is 3.2:1 and is not used for text.

## Typography

**Latin Font:** Readex Pro (variable, weights 200–700 loaded), fallback system-ui, sans-serif. Geometric, slightly wide, with a weight axis that the system uses as its state channel.
**Arabic Font:** Reem Kufi (weights 400–700), fallback Readex Pro. Applied to every `[lang="ar"]` element; nudged down 0.025em on the name so its baseline registers with Readex Pro.

Body text uses tabular numerals throughout so rankings and dates align.

### Hierarchy
- **Display** (700, clamp(4.5rem, 12.5vw, 12.5rem), 0.92, -0.04em): The name only, Latin and Arabic at the same size, one word per line.
- **Headline** (700, clamp(3rem, 8vw, 7rem), 0.95, -0.04em): Section opener titles and the contact heading; each paired with its Arabic equivalent at clamp(2rem, 5vw, 4.5rem) 700.
- **Figure** (300, clamp(3rem, 7vw, 6rem), 0.9, -0.04em): The one decisive number or word per record entry; goes to 700 red when lit.
- **Index Title** (400, clamp(1.6rem, 3.2vw, 2.75rem), 1.05, -0.03em): Project names in the index; goes to 700 red when lit.
- **Lede** (600, clamp(1.5rem, 2.8vw, 2.5rem), 1.15, -0.02em): First line of the size waterfall under the name, followed by 400 at clamp(1.2rem, 1.8vw, 1.6rem) and muted 1rem.
- **Title** (600, clamp(1.35rem, 2.2vw, 1.75rem), 1.2, -0.01em): Entry, certification, and timeline headings.
- **Body** (400, 1.0625rem, 1.6): Paragraphs, capped at 52–62ch.
- **Label** (400, 0.9375rem): Nav, meta, tags, form labels (500), footer.
- **Caption** (400, 0.8125rem, muted): Set labels on specimen panels, naming the face, weight, and guide.

### Named Rules
**The Weight Is State Rule.** Hover, focus-within, and current are expressed by moving the weight axis (to 700) with a 0.25–0.35s ease-out; colour changes, where they happen, travel with the weight change.

**The Waterfall Rule.** When a block of facts stacks, step it down in size and weight like a specimen waterfall rather than adding headings.

## Layout

Full-bleed bands stacked vertically, each separated by a 1.5px ink rule. Horizontal padding is always the gutter (clamp(1.25rem, 4vw, 3rem)); section blocks open with clamp(4rem, 9vw, 7.5rem) above. Red openers bleed to the viewport edges by negating the gutter.

Content inside sections is a three-column specimen grid: a fixed label column (minmax(9rem, 16rem)) for the figure or date, a fluid body, and an optional 15rem image column. Column gap is clamp(1.5rem, 4vw, 4rem) everywhere. The name sheet is two equal halves (paper Latin, red Arabic) at min(68svh, 46rem).

The strip nav is sticky, 3.5rem tall, three columns (monogram, centred links, location). Anchors scroll with a strip-height offset.

Breakpoints: at 960px entries drop the image column under the body and the contact block stacks; at 720px every grid collapses to one column, the name sheet stacks, and the nav hides the location and one link.

## Elevation & Depth

Flat. No shadows anywhere. Depth comes only from tonal panels (red against paper) and rules: 1.5px ink for structure and image frames, colour-mixed hairlines for rows.

**Shadow Vocabulary:** none.

### Named Rules
**The Flat Print Rule.** Nothing lifts. If an element needs separation, it gets a rule or a panel, never a shadow, blur, or gradient.

## Shapes

Square corners on every element (0px radius, set explicitly on inputs to override UA styles). Photographs are cropped 4:5 with object-fit cover, framed in a 1.5px ink rule and desaturated slightly (saturate 0.9); screenshot documents keep their native ratio. The recurring decorative line is the dashed 1px baseline guide in currentColor at 40–45% opacity, extended well past the panel edges and clipped by the panel.

## Components

### Buttons
Flat slabs of colour set in body type, square, no border.
- **Primary** (Get in touch): signal red, on-red text, 500 weight, 1.05rem 1.75rem padding. Hover moves weight to 700.
- **Ink** (form submit, on the red contact block): ink fill, on-red text, same shape. Disabled shows a progress cursor at 0.85 opacity while sending.

### Strip Navigation
Sticky paper strip with a 1.5px ink bottom rule. Monogram "MY" in 700; links in 400 that go to 700 on hover and when their section is in view (`aria-current`, set by an IntersectionObserver); location in muted ink.

### Section Opener (signature)
Full-bleed red band: English headline left, Arabic equivalent right on a shared baseline, a dashed baseline guide running through both, and a small "baseline" set label bottom-left.

### Record Entry (signature)
Three-column row on a hairline divider: light figure, title + muted meta + body, framed photo. The whole entry lights its figure (700, red) on hover or focus-within.

### Project Index Row
Link row on a hairline divider: index title, description, muted tags with a red "Code on GitHub" marker. Title lights to 700 red on hover or focus-visible. A row may carry a demo video spanning the body columns, framed in the ink rule on an ink ground.

### Character Set
Definition list: muted category label, then items set at clamp(1.4rem, 2.6vw, 2.25rem) weight 300 that individually go to 700 on hover.

### Inputs
Paper fields with a 1.5px ink border, square, 0.9rem 1rem padding, red caret. On the red contact block, focus is a 3px on-red outline at 2px offset.

### Contact Block
Red panel: headline and Arabic line, intro, a ruled link list (6.5rem label column, links at 500), and the form. Selection inverts to ink; focus outlines switch to on-red.

## Do's and Don'ts

### Do:
- **Do** give red whole surfaces (#c8231a panels) or the single lit item, and set all text on it in #fff4ef.
- **Do** express hover and current state by moving Readex Pro to 700 with the ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)).
- **Do** pair every major English heading with its Arabic equivalent in Reem Kufi on a shared baseline.
- **Do** separate content with 1.5px ink rules or 25% ink hairlines, and frame photos in the 1.5px ink rule.
- **Do** keep set labels (0.8125rem captions) literal: they name the face, weight, or guide they sit on.
- **Do** use the user's own photos and frames from his own media; never stock or generated portraits.

### Don't:
- **Don't** use cards, rounded corners, shadows, gradients, or icon tiles.
- **Don't** put ink text on red; it is 3.2:1.
- **Don't** add a dark theme or a white "Hi, I'm" hero; the world is warm paper.
- **Don't** add eyebrow or kicker labels above headings; the only small labels are set labels naming a guide.
- **Don't** introduce a second accent hue; secondary emphasis is ink-muted or weight.
