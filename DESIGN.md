---
name: Željko Prović — Portfolio
description: AI assistants and websites for small businesses, drawn as a technical drawing sheet.
colors:
  paper: "#fbfbf8"
  paper-2: "#f3f4f1"
  ink: "#1d4f91"
  ink-deep: "#163d70"
  ink-soft: "#e8eef6"
  carbon: "#0f1b2d"
  graphite: "#4a5568"
  rule: "#d9dee6"
  ink-on-carbon: "#8fb3e3"
  carbon-rule: "#3a4a63"
  carbon-label: "#8fa3bd"
  carbon-text: "#d8e0ea"
  error: "#a3261b"
  success: "#1f6b3a"
typography:
  display:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.6rem)"
    fontWeight: 680
    lineHeight: 0.98
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.5rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 108"
  title:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(1.9rem, 3vw, 2.6rem)"
    fontWeight: 680
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 110"
  quote:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(1.45rem, 2.7vw, 2.3rem)"
    fontWeight: 450
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Source Sans 3 Variable, Segoe UI, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Source Sans 3 Variable, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.15
  label:
    fontFamily: "Archivo Variable, Arial Narrow, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 75"
rounded:
  none: "0"
  circle: "50%"
spacing:
  grid-minor: "8px"
  grid-major: "40px"
  gutter-mobile: "1.25rem"
  gutter-desktop: "2.5rem"
  column-gap: "3rem"
  section-mobile: "5rem"
  section-desktop: "7rem"
  container: "78rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.5rem"
    height: "3.5rem"
  button-primary-hover:
    backgroundColor: "{colors.ink-deep}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.5rem"
    height: "3.5rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink-soft}"
  callout-number:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "1.75rem"
  form-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.none}"
    padding: "0.9rem 1rem 0.6rem"
  form-field-focus:
    backgroundColor: "{colors.ink-soft}"
  title-block-cell:
    textColor: "{colors.carbon}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.8rem"
  header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.carbon}"
    height: "4rem"
---

# Design System: Željko Prović — Portfolio

## Overview

**Creative North Star: "The Drawing Sheet"**

The site is a technical drawing (JUS/ISO sheet) of how the work functions. Everything that is drawn, measured or actionable is in one blue ink on near-white drafting paper; text is carbon. Structure comes from 1px hairlines, dimension lines with end caps, circled part callouts, a bill-of-materials table and a title block, never from cards, shadows or tinted tiles. The drafting grid (8px minor, 40px major) only appears inside drawing fields, so the page reads as paper with drawings placed on it, not as graph paper wallpaper.

Density is calm and generous: sections breathe at 5rem / 7rem vertical padding inside a 78rem sheet, and the display type is wide and tight while labels are condensed caps, so the Archivo width axis carries the hierarchy. Two carbon bands (credentials and footer) are the only change of ground: the proof reads as a reversed sheet, and the footer closes the page as a reversed title block.

Motion is the drawing itself: lines and dimensions draw in (stroke-dashoffset and scale from the line's origin) as each section enters, content rises 14px, callouts pop from 0.6 scale. Easing is exponential ease-out only; nothing overshoots. Everything is gated behind `prefers-reduced-motion: no-preference` and a `.js` class, so the static page is complete.

**Key Characteristics:**
- One ink (#1d4f91) for every line, dimension, callout and primary action.
- 1px hairlines and square corners; circles only for true circles (callouts, pins, portrait).
- Archivo width axis: wide display (108–112), condensed caps labels (75).
- Drafting grid only inside drawing fields.
- Lines draw themselves on entry; exponential ease-out, no overshoot.

## Colors

A two-ink drafting palette: blue ink and carbon on warm-neutral paper, with a reversed carbon variant for proof and closure.

### Primary
- **Drafting Ink** (`ink`): every drawn line, dimension, leader, callout ring, link, focus ring, selection and the primary button. Hard-coded into inline SVG strokes as the same value.
- **Deep Ink** (`ink-deep`): primary button hover only.
- **Ink Wash** (`ink-soft`): ghost button and language-switch hover, focused form field ground.

### Neutral
- **Drafting Paper** (`paper`): page ground, drawing-field ground, label knock-outs behind dimension text.
- **Second Sheet** (`paper-2`): Agent and Contact section ground, applied at 60% so the shift is barely there.
- **Carbon** (`carbon`): all body and heading text; strong 1px frames (title block, form, BOM table, screenshots); ground of the credentials band and footer.
- **Graphite** (`graphite`): secondary text, leads, label cells, field labels.
- **Rule Grey** (`rule`): section dividers, list separators, chat bubbles and chip borders.

### Reversed sheet (carbon band only)
- **Ink on Carbon** (`ink-on-carbon`): the ink role on carbon ground: rules, labels, link underlines, focus and selection inside the band and footer.
- **Carbon Rule** (`carbon-rule`): title-block hairlines and resting link underlines in the footer.
- **Carbon Label** (`carbon-label`): label cells in the footer title block.
- **Carbon Text** (`carbon-text`): secondary text and links on carbon.

### Status
- **Error Red** (`error`) and **Success Green** (`success`): contact form status and invalid field labels only.

### Named Rules
**The One Ink Rule.** If it is drawn, measured or clickable, it is ink. Nothing else gets a hue; there is no secondary accent.

**The Reversed Sheet Rule.** On carbon ground, `ink` is swapped for `ink-on-carbon`, including focus outlines and `::selection`. Never put `ink` on `carbon`.

## Typography

**Display Font:** Archivo Variable, width axis in use (with Arial Narrow, sans-serif)
**Body Font:** Source Sans 3 Variable (with Segoe UI, sans-serif)

**Character:** One family plays two roles through its width axis: wide, tightly tracked headings that read as a drawing's title, and condensed caps that read as title-block lettering. Source Sans 3 keeps running text plain and legible on a phone.

### Hierarchy
- **Display** (680, clamp 2.6–5.6rem, 0.98, wdth 112): the hero headline only, capped at 13ch (15ch and a smaller clamp for English). Drops to wdth 100 below 30rem.
- **Headline** (650, clamp 2–3.5rem, 1.02, wdth 108): every section heading.
- **Title** (680, clamp 1.9–2.6rem, 1, wdth 110): project names. Smaller display-face titles (1.1–1.5rem, 600–650) name flow nodes, steps, BOM items and minor projects.
- **Quote** (450, clamp 1.45–2.3rem, 1.25): the single verbatim recommendation on the carbon band.
- **Lead** (400, 1.2rem rising to 1.35rem, 1.5, graphite): the sentence under a heading, capped at 32–36rem.
- **Body** (400, 1.0625rem, 1.6): running text, about 40rem max.
- **Label** (600, 0.75rem, 0.08em, uppercase, wdth 75): title-block cells, field labels, `dt` terms, dimension text, drawing captions, callout numerals.

### Named Rules
**The Width Axis Rule.** Hierarchy is carried by width as much as size: headings go wide (104–112), labels go condensed (75–85). Do not substitute a second display family.

**The Tabular Figures Rule.** Dates, metrics and BOM positions use tabular lining figures.

## Layout

A centred sheet (`container`, 78rem) with 1.25rem gutters rising to 2.5rem at 48rem. Sections stack on a 12-column grid from 64rem with a 3rem column gap: the hero splits 7/5 (copy / drawing) with the title block spanning columns 5–12 beneath; Agent splits 5/7 with the copy column sticky; projects alternate 7/5 and mirrored 5/7, then a full-width framed drawing, then minor projects as a single inline line sized by importance. Section padding is 5rem, 7rem from 48rem. Every section is separated by a full-bleed 1px `rule` line.

Responsive changes are structural, not shrunk: horizontal flows and timelines turn vertical below 40rem / 48rem, with the connecting line rotating to the left edge; the BOM table collapses to a two-column position + content layout and visually hides its header; the title block goes from 4 cells to a 2x2 grid.

The drafting grid (`grid-minor` / `grid-major`) is a background on drawing fields only: the hero schematic, the agent flow, the admin process drawing.

## Elevation & Depth

Completely flat. There are no drop shadows, no blur, no glass, no gradients of colour. Depth is conveyed by the frame weight (rule grey for quiet containers, carbon for documents, ink for drawings), by a change of ground (paper, paper-2, carbon band), and by white-on-paper knock-outs (`#fff` fills inside agent nodes and bubbles). The sticky header is 95% paper with `backdrop-filter: none`.

The only `box-shadow` in the build is an inset fill on the process pins (a ring drawn with two inset spreads), which is a drawing technique, not elevation. The grid itself is drawn with hard-stop `linear-gradient` lines, which is how the world draws its paper, not a colour gradient.

### Named Rules
**The Flat Sheet Rule.** Nothing floats above the paper. Hover changes ink, underline or outline offset, never lifts.

## Shapes

Square corners everywhere: buttons, fields, tables, frames, chips, bubbles, screenshots. Circles appear only where a drawing would draw a circle: part callout numerals (1.75rem), process ticks (2.15rem), pins, typing dots and the portrait ring. Lines are 1px, solid for structure, dashed for provisional things (the typing indicator, a placeholder note). Dimension lines carry 1px end caps and a label knocked out of the line on a paper ground. Documents on the carbon band sit inside a 1px outline offset 8px (12px on hover), like a mounted sheet.

## Components

### Buttons
Rectangular, inked, with an arrow that travels.
- **Shape:** square corners (0), 1px ink border, min height 3.5rem.
- **Primary:** ink ground, white text, Archivo 600 at 1.0625rem, padding 0.85rem 1.5rem; hover to deep ink.
- **Ghost:** transparent with ink text and border; hover to ink wash.
- **Motion:** background/colour 0.35s exponential ease-out; trailing arrow SVG shifts 4px right on hover. Disabled is 60% opacity with a progress cursor.
- **Text link:** ink with a 35% ink underline at 0.22em offset that goes full ink on hover.

### Title Block
The world's signature. A `dl` of label cells framed in 1px carbon, labels in graphite condensed caps above values (0.8rem, wdth 85). 4 cells across from 40rem, 2x2 below. Appears at the hero and, reversed in carbon-rule hairlines, as the footer.

### Dimension Line
A 1px ink line with 1px end caps and a condensed-caps label centred on a paper knock-out. Horizontal above screenshots (labelled with the domain) and drawings; vertical (label rotated -90deg) beside the hero chat. Draws in from its origin.

### Part Callout
A 1.75rem ink circle with a condensed numeral, on paper. Numbers the outputs of a drawn flow; joined to their source by a 1px ink leader path that draws itself.

### Bill of Materials
The services table: framed in carbon, rows split by rule hairlines, columns Position (tabular, ink, wdth 85) / Item (display 650) / Detail (graphite) / Price (ink label). Collapses to two columns on mobile.

### Inputs / Fields
- **Style:** cells of one carbon-framed form, divided by 1px carbon hairlines; label above in graphite condensed caps; borderless transparent input at 1.1rem.
- **Focus:** whole cell washes to `ink-soft`, label turns ink; keyboard focus adds a 2px inset ink outline.
- **Error:** label turns `error`; the status line reports below in `error` or `success`.

### Navigation
Sticky 4rem header on paper, 1px rule bottom border. Name in Archivo 650 wdth 112. Desktop links in Archivo 550 at 0.97rem, carbon, with a 1px ink underline that draws from the left on hover. Language switch is a 1px ink-framed SR/EN segment with the current language filled ink. Below 48rem a "menu" button opens a full-width list of display-face links with ink arrows, separated by rule lines.

### Drawn Flow
Nodes framed in 1px carbon (input) or ink on white (agent-side), lettered A/B/C in labels, joined by 1px ink connectors that draw in; outputs fan out through a single ink leader path to numbered callouts.

## Do's and Don'ts

### Do:
- **Do** draw every line, dimension, callout, link and primary action in `ink`, and swap to `ink-on-carbon` on carbon ground.
- **Do** frame with 1px hairlines: rule grey for quiet, carbon for documents and tables, ink for drawings.
- **Do** keep corners square; use circles only for callouts, ticks, pins and the portrait.
- **Do** set labels in Archivo condensed caps (wdth 75, 0.08em) and headings wide (wdth 104–112, negative tracking).
- **Do** let lines draw themselves on entry with `cubic-bezier(0.16, 1, 0.3, 1)`, and keep the static page complete without JS or motion.
- **Do** restrict the drafting grid to drawing fields.

### Don't:
- **Don't** add drop shadows, blur, glass or colour gradients; the grid's hard-stop line gradients are the only gradients.
- **Don't** introduce a second accent hue or tint panels in colours other than `paper-2` and `carbon`.
- **Don't** use rounded rectangles or icon-in-square tiles.
- **Don't** use overshooting or bouncing easing.
- **Don't** add kicker labels or decorative section numbers above headings; numbering belongs to callouts, BOM positions and the title block.
- **Don't** put `ink` text or lines on `carbon`.
