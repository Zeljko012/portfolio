---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/en/index.astro"]
---

# Surface: portfolio home (sr `/`, en `/en/`)

Mode: Persuade. Audience: Serbian small-business owners on phones; foreign clients/employers. Action: try the live agent, or send a message.

## Direction contract

THESIS: The portfolio is a technical drawing sheet: the work is shown as a dimensioned drawing of how it functions, then handed over to run. Refuses the split hero + row of equal cards.

OWN-WORLD: Drafting paper #fbfbf8 with a faint 8px/40px blue grid; ink #1d4f91 for every line, dimension, leader and the primary action; carbon #0f1b2d text; rule grey #d9dee6. 1px hairlines, square corners, no shadows, no gradients, no glass, no icon tiles. Archivo (width axis: condensed caps for title-block cells, wide for display), Source Sans 3 body. Title block (zaglavlje) table on each sheet, numbered sheets 01–07, part callouts (circled numbers with leader lines).

STORY: Visitor reads one sentence of what he does, sees the agent drawn as a working schema (kupac → agent → termin), tries it, scans projects ranked by size, sees certificate + letter, services, process, contact.

FIRST VIEWPORT: Left 7/12: sheet label "LIST 01", headline at display scale, subline, primary blue button "Isprobaj mog AI agenta" + secondary "Kontaktiraj me", small credential line. Right 5/12: an animated drawn chat schematic (labelled "primer razgovora") with dimension lines "24 h" and part callouts to Cal.com/Sheets/Gmail. Bottom-right: title block with name, Požarevac, date, sheet 01/07.

FORM: Technical drawing sheet (JUS/ISO), own list position 7, seed key beefc383. Raises: billing-by-size projects (festival lineup), strict 1px hairline module system (Japanese density), damped overshoot motion (VU meter). Signature interaction: lines and dimensions draw themselves (stroke-dashoffset) as each sheet enters; hero schema plays a short scripted exchange.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Adaptations (cited)

- Single sheet ("01 od 01") with title blocks only at hero and footer, instead of sheets 01–07: the craft floor bans kicker labels and decorative section numbers above headings; the drawing grammar lives in hairlines, dimension lines and the title block instead.
- Carbon #0f1b2d band for Sertifikat i preporuka and the footer: the credentials are the page's second focal point and need a change of ground to read as proof, not more drawing; the footer closes the page as the sheet's title block in reverse.
- Motion easing is exponential ease-out only (detector flagged overshoot as bounce); the "damped overshoot" raise is dropped.
- No live status dot: the hero panel is labelled as an illustration and must not imply the agent is online.
