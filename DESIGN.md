---
name: Jenny M.
description: Personal website and printable CV of a hybrid designer, from brand to browser. Sumi ink on paper-white water, running as live code.
colors:
  ink-depth: "#0A1A33"
  ink: "#1E2D4A"
  dilute: "#606D80"
  feather: "#AEB6C2"
  mist: "#DDE2E8"
  still-water: "#EDF0F3"
  paper: "#F6F7F9"
  basin-dilute: "#C3CEE0"
typography:
  display:
    fontFamily: "Alegreya Sans, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "clamp(4rem, 10.5vw, 6rem)"
    fontWeight: 300
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Alegreya Sans, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Alegreya Sans, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 300
    lineHeight: 1.25
  title-project:
    fontFamily: "Alegreya Sans, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.15
  lead:
    fontFamily: "Alegreya Sans, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.35rem, 2.3vw, 1.75rem)"
    fontWeight: 300
    lineHeight: 1.375
  body:
    fontFamily: "Alegreya Sans, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Alegreya Sans, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.2em"
  button:
    fontFamily: "Alegreya Sans, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 500
    letterSpacing: "0.16em"
rounded:
  none: "0"
  hairline: "2px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4rem)"
  section: "clamp(5rem, 11vw, 9rem)"
  grid-gap: "2rem"
  block: "3.5rem"
  container: "80rem"
components:
  button-primary:
    backgroundColor: "{colors.ink-depth}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.hairline}"
    padding: "0 1.5rem"
    height: "3rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink-depth}"
    typography: "{typography.button}"
    rounded: "{rounded.hairline}"
    padding: "0 1.5rem"
    height: "3rem"
  button-outline-hover:
    backgroundColor: "{colors.still-water}"
    textColor: "{colors.ink-depth}"
  button-small:
    padding: "0 1rem"
    height: "2.25rem"
  button-inverse:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.hairline}"
    padding: "0 1.5rem"
    height: "3rem"
  button-inverse-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-depth}"
  topbar:
    textColor: "{colors.ink-depth}"
    height: "4rem"
  nav-link:
    textColor: "{colors.dilute}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.ink-depth}"
  placeholder-tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-depth}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.6rem"
  contact-row:
    backgroundColor: "{colors.ink-depth}"
    textColor: "{colors.paper}"
    padding: "1.35rem 0"
  menu-dropdown:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-depth}"
    rounded: "{rounded.hairline}"
    padding: "0.5rem"
    width: "14rem"
---

# Design System: Jenny M.

## Overview

**Creative North Star: "Live Marbling Ink"**

Sumi indigo floats on paper-white water, and the water is code. The hero is a working WebGL marbling basin: moving the pointer stirs it, a click drops ink, and a new drop falls on its own every few seconds. Everything below the hero is the still margin of that basin. It is calm, light and printed-feeling: one humanist sans in light weights, 1px ink hairlines, wide-tracked small capitals for labels, and a lot of paper. The marbled currents are the only ornament. Where an image is missing, a marbled SVG drawn by script stands in, so the page never ships a raster it did not earn.

The palette is one indigo at four dilutions, from the deepest ink to a faint feather, on a cool paper ground. Contrast comes from dilution, not from a second hue. Exactly one section, Contact, is drenched in the deepest ink, and the light marbling turns pale over it. The system is flat: no shadows, 2px corners, borders as hairlines. Depth comes only from the frosted top bar and the drenched basin.

daisyUI 5 is the component base, themed into the ink as the custom theme "ink" (stock themes are switched off). The screen and the printed A4 CV are both first-class: the print stylesheet strips the ink and the interface and leaves a black-on-white document.

**Key Characteristics:**
- One indigo hue at four dilutions on paper-white; no second hue.
- Alegreya Sans only; weight 300 for everything large, 500 for labels and buttons.
- Live ink in the hero, marbled SVG for every placeholder; marbling is the only ornament.
- Flat: no shadows, 2px corners, 1px hairlines.
- A frosted, see-through top bar and one drenched indigo Contact basin.
- A first-class print stylesheet: Save as PDF gives a clean A4 CV.

## Colors

A single sumi indigo, diluted in steps on cool paper-white water.

### Primary
- **Indigo Depth** (ink-depth): body text, headings, filled buttons, focus outlines, text selection, the timeline and skill-current strokes, and the background of the drenched Contact basin. It is the ink at full strength.

### Secondary
- **Ink Current** (ink): the mid-strength ink of the fluid hero and the marbled placeholders on paper. Also daisyUI's secondary and neutral.

### Neutral
- **Dilute** (dilute): secondary text: pitch support lines, dates, metadata labels, project descriptions, inactive nav links. The lightest ink allowed for text on paper.
- **Feathered** (feather): non-text only: list markers, the top bar's bottom hairline, the scrollbar thumb.
- **Mist** (mist): section-dividing hairlines and the empty steps of scale bars.
- **Still Water** (still-water): the resting ground behind a marbled placeholder.
- **Paper-White Water** (paper): the page ground, text on ink, the placeholder tag, the frosted bar's tint.
- **Basin Dilute** (basin-dilute): secondary text on the drenched Contact basin (row labels, footer). It is the dilute step for the dark ground.

### Named Rules
**The Four Dilutions Rule.** Every color on screen is the same indigo at a dilution, or paper. Never add a second hue for emphasis; step the ink up or down instead. (The theme's success, warning and error colors exist only to complete daisyUI and are not part of the visual system.)

**The One Basin Rule.** Only one section is drenched in Indigo Depth: Contact, at the end of the page. Every other section sits on paper.

**The Feather Is Not Text Rule.** Feathered is for markers, hairlines and the scrollbar. Text on paper goes no lighter than Dilute.

## Typography

**Display Font:** Alegreya Sans (with Segoe UI, ui-sans-serif, sans-serif)
**Body Font:** Alegreya Sans (same family)
**Label Font:** Alegreya Sans in tracked capitals

**Character:** A humanist sans with a calligraphic root, so the letters carry the brush without a second face. Self-hosted in weights 300, 400, 500 and 700, roman and italic, Latin and Latin Extended.

### Hierarchy
- **Display** (300, clamp 4rem to 6rem, line-height 0.92, tracking -0.035em): the name in the hero only.
- **Headline** (300, clamp 2.25rem to 3.75rem, line-height 1.02, tracking -0.02em): section titles. Balanced wrapping.
- **Title** (300, 1.6rem to 1.9rem, line-height 1.25): employer names, skill stages, the degree. Contact values use the same light voice at clamp 1.35rem to 2.25rem.
- **Title, project** (400, clamp 1.35rem to 1.75rem, line-height 1.15): project names in the work grid; underline on hover.
- **Lead** (300, clamp 1.35rem to 1.75rem, line-height 1.375): the hero pitch and the opening line of About; max about 30ch.
- **Body** (400, 1.125rem, line-height 1.6): running text, 46ch to 62ch measure. Pretty wrapping.
- **Label** (500, 0.78rem, tracking 0.2em, uppercase): nav links, dates, category headings in Tools, language levels, contact row labels, placeholder tags. Numbers in labels use tabular lining figures.
- **Button** (500, 0.8rem, tracking 0.16em, uppercase; 0.72rem on small buttons).

### Named Rules
**The Light Ink Rule.** Large type gets lighter, not heavier: weight 300 for display, headlines and titles. Weight 500 is reserved for the small caps of labels and buttons.

**The One Family Rule.** Alegreya Sans carries every role. Hierarchy comes from size, weight and tracking, never from a second typeface.

**The Metadata Caps Rule.** Tracked capitals label data that sits beside or under its subject (a date, a category, a level, a field name). They are never a decorative kicker set above a heading.

## Layout

A centred container (max 80rem) with a fluid side gutter (clamp 1.25rem to 4rem). Sections are separated by generous vertical padding (clamp 5rem to 9rem) and a 1px Mist hairline at the top of each section after About. On desktop the content sits on a 12-column grid with 2rem gaps: section titles take the first 4 columns and the content takes the last 8, which leaves a still left margin. About puts a 4:5 portrait in 4 to 5 columns beside 6 to 7 of text. The work grid alternates 8+4 and 4+8 spans with a 6rem drop on the second item of each pair, then closes on 6+6; placeholders are 16:9, 4:5 or 4:3.

The hero fills the viewport (100svh) under a fixed 4rem top bar. Text holds the left 40rem over a paper wash that fades out by 64% across; live ink owns the right side. Under 768px the text drops to the bottom of the hero over a vertical paper wash, the desktop nav collapses into a daisyUI dropdown, and the skills current turns from a wavy horizontal line into a vertical 1.25px ink rule with the stage marks sitting on it. Breakpoints are Tailwind's defaults (640px, 768px, 1024px). Anchor scrolling is smooth with a 5rem offset for the bar, and instant under reduced motion.

## Elevation & Depth

Flat. The daisyUI theme sets depth and noise to 0, and no element casts a shadow. Depth is carried by three things only: the frosted top bar (paper at 72% with a 14px blur and 1.2 saturation, over a 1px feathered hairline), the paper wash that lifts hero text off the live ink, and the drenched Contact basin with its pale marbling at 22% opacity.

### Named Rules
**The Flat Water Rule.** Nothing floats above the paper by shadow. If something must read as above, frost it or drench it.

## Shapes

Corners are a hairline 2px on every daisyUI box, field and selector (buttons, the dropdown menu). Image placeholders and the placeholder tag are square-cut (0). Borders are always 1px: Mist between sections, Feathered under the bar, ink on outline buttons, paper at 22% between contact rows. Icons are inline SVG with a 1.25px to 1.5px round stroke, no fill. The one recurring geometry is the circle-drop: filled, ringed and concentric ink circles mark timeline points and skill stages, read like drops spreading on water.

## Components

### Buttons
Tracked capitals in a 2px rectangle; quiet and exact.
- **Shape:** hairline corners (2px), 3rem tall, 1.5rem side padding; small buttons 2.25rem tall with 1rem padding.
- **Primary:** Indigo Depth fill with paper text; darkens 7% toward black on hover (daisyUI's own hover). One per view: "Email me" in the hero, the skip link.
- **Outline:** ink border and text on transparent (on a 70% paper tint over the hero ink); on hover it takes a Still Water wash darkened 7% and the border melts into it. Used for Save as PDF and Ask for samples.
- **Ghost:** the mobile Menu trigger.
- **Inverse (on the basin):** paper border and text on transparent; fills with paper and turns text to ink on hover.
- **Arrow:** a trailing 1rem stroked arrow slides 0.25rem right on hover over 0.4s with the ink easing.
- **Focus:** a 2px ink outline at 3px offset everywhere; paper outline on the basin.

### Navigation
- **Top bar:** fixed, 4rem tall, frosted paper (see Elevation). Name on the left at 1.125rem 500; on desktop, five label-caps links and a small outline Save as PDF button.
- **Links:** Dilute at rest, Indigo Depth on hover or when current, with a 1px underline that draws from the left over 0.5s.
- **Mobile:** links and Save as PDF move into a daisyUI dropdown menu, 14rem wide on paper with a Mist border.

### Contact rows
The four stacked rows in the drenched basin, always in this order: Email, Phone, LinkedIn, GitHub.
- **Structure:** a three-column grid (2.75rem icon, value, arrow) with 1.35rem vertical padding, separated by paper hairlines at 22%.
- **Content:** a 1.5rem stroked icon, a label-caps field name in Basin Dilute, and the value in light 300 at clamp 1.35rem to 2.25rem that wraps anywhere.
- **Hover:** the value underlines and the arrow slides 0.35rem right.

### Marbled placeholder
A script-drawn SVG marbling (turbulence noise swirled by a second noise, cut into thin contour lines) on Still Water, in Ink Current on paper and in paper on the basin. Each one has its own seed and frequency. A paper label-caps tag sits bottom-left, 0.75rem in, saying what will replace it. Used for the portrait, the six project slots and the Contact basin texture.

### Ink basin (signature)
A full-bleed WebGL fluid in the hero. Pointer movement stirs it, a click or tap drops ink, the first drop falls after 3.5s and then one every 3.8s to 7s, sometimes with a fan of currents. It pauses when hidden. Under reduced motion, or without WebGL, the canvas is removed and a still marbled SVG shows instead.

### Timeline and current
Experience uses daisyUI's vertical compact timeline with ink connectors and circle-drop marks (filled for the latest role, ringed for earlier). Skills use a wavy 1.25px ink line running through four stage marks, Brand, Print, Screen, Code, each mark one step further from a drop toward code.

### Print CV
Save as PDF calls the browser's print dialog. The print stylesheet sets A4 with 14mm by 15mm margins, black on white at 10.5pt, and hides the bar, the ink, the hero actions, the work grid, the portrait and every marbling. A print-only contact line appears under the name, rebuilt from the contact rows that hold real details. Skill stages print as four columns, Education and Languages as two.

## Do's and Don'ts

### Do:
- **Do** keep the frosted, see-through top bar: paper at 72% with a 14px blur, fixed, 4rem tall.
- **Do** keep the four contact rows stacked in the order Email, Phone, LinkedIn, GitHub inside the one drenched basin.
- **Do** keep every Save as PDF button wired to print, and check the A4 print stylesheet whenever the screen design changes.
- **Do** build components from daisyUI themed as "ink" (2px radius, depth 0, noise 0); never enable a stock theme.
- **Do** draw missing images as marbled SVG placeholders with an honest label tag, never as stock or generated rasters.
- **Do** use the ink easing (cubic-bezier(.16, 1, .3, 1)) for underlines and arrow nudges, and respect reduced motion.
- **Do** keep text on paper at Dilute or darker.

### Don't:
- **Don't** introduce a second hue; step the indigo instead.
- **Don't** add box shadows or lift cards; the system is flat.
- **Don't** drench a second section in Indigo Depth.
- **Don't** use a second typeface or heavy display weights; big type stays at 300.
- **Don't** set tracked capitals as a kicker or eyebrow above a heading.
- **Don't** use icon fonts, emoji or text glyphs as icons; icons are inline stroked SVG.
