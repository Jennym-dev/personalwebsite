---
name: Jenny M.
description: Personal website and printable CV of a hybrid designer, run as her own identity program. One JM monogram, one cobalt, big wide type.
colors:
  cobalt: "#2B3BFF"
  night: "#0C0D1A"
  white: "#FAFAFC"
  slate: "#4A4D66"
  haze: "#D8DBFF"
  night-mist: "#B9BCD6"
  tint: "#EEF0FF"
  line: "#DADDF5"
typography:
  display:
    fontFamily: "Anybody, Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(3.4rem, 8.2vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Anybody, Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.25rem, 5.2vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Anybody, Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.7rem, 3vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  title-project:
    fontFamily: "Anybody, Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.6rem, 2.8vw, 2.3rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 120"
  lead:
    fontFamily: "Archivo, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.05rem)"
    fontWeight: 500
    lineHeight: 1.22
  body:
    fontFamily: "Archivo, Segoe UI, ui-sans-serif, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Anybody, Archivo, ui-sans-serif, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 130"
  button:
    fontFamily: "Anybody, Archivo, ui-sans-serif, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 130"
  code:
    fontFamily: "ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "clamp(0.8rem, 1.3vw, 0.98rem)"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  none: "0"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4rem)"
  section: "clamp(5rem, 10vw, 8.5rem)"
  case: "clamp(2.5rem, 5vw, 4rem)"
  row: "2.25rem"
  container: "84rem"
components:
  button-primary:
    backgroundColor: "{colors.cobalt}"
    textColor: "#FFFFFF"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "3.25rem"
    padding: "0 1.6rem"
  button-white:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.cobalt}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "3.25rem"
    padding: "0 1.6rem"
  button-white-hover:
    backgroundColor: "{colors.night}"
    textColor: "#FFFFFF"
  button-line-white:
    backgroundColor: "transparent"
    textColor: "#FFFFFF"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "3.25rem"
    padding: "0 1.6rem"
  button-line-white-hover:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.cobalt}"
  button-outline-night:
    backgroundColor: "transparent"
    textColor: "{colors.night}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "3.25rem"
    padding: "0 1.6rem"
  button-outline-night-hover:
    backgroundColor: "{colors.night}"
    textColor: "#FFFFFF"
  button-sm:
    height: "2.4rem"
    padding: "0 1rem"
  switch-option:
    backgroundColor: "transparent"
    textColor: "#FFFFFF"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "2.5rem"
    padding: "0 1.1rem"
  switch-option-checked:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.cobalt}"
  nav-link:
    textColor: "{colors.slate}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.night}"
  placeholder-plate:
    backgroundColor: "{colors.tint}"
    rounded: "{rounded.none}"
  placeholder-plate-hover:
    backgroundColor: "{colors.cobalt}"
  placeholder-tag:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    padding: "0.3rem 0.55rem"
  contact-row:
    textColor: "#FFFFFF"
    padding: "1.3rem 0"
---

# Design System: Jenny M.

## Overview

**Creative North Star: "The Client Is Me"**

The site is Jenny's own identity program, presented the way a brand book presents a mark. One JM monogram, drawn as a single unbroken stroke in which the J's stem is the M's first leg, stands for one person doing both crafts. One cobalt owns whole fields: the hero opens on it and the contact section closes on it. Between them sits a white ground with night text, one night band for the skills path, and wide, heavy Anybody display type that carries the voice.

The world is graphic, flat and square. Depth never comes from shadow or gradient; it comes from colour fields, 2px rules and the single frosted top bar. Line drawing is the house illustration language: the monogram's construction grid, and every missing image drawn as a single-stroke plate. The mark lives in code, so small code-made moments (the name's width following the pointer, the monogram drawing itself, the Mark / Grid / Code switch) are part of the identity, not decoration.

It refuses the soft paper look and the name-over-card-grid portfolio. On screen it is not print-like; the printed A4 CV is a separate, quiet document produced by its own stylesheet.

**Key Characteristics:**
- Cobalt as a field, not an accent: whole sections, not sprinkled highlights.
- Anybody at wide widths (115-140%) and weight 800 for every display voice; Archivo for reading.
- Square corners everywhere in the interface; 2px rules as the structural line.
- Flat: no shadows, no gradients. One translucent layer, the frosted top bar.
- Line-drawn placeholders in cobalt on tint, honestly labelled.
- Motion is snappy and short on one shared ease; everything respects reduced motion.

## Colors

One saturated blue against near-white and near-black, with a small family of blue-tinted greys that keep every neutral in the same hue.

### Primary
- **Signal Cobalt** (cobalt): the brand colour. Fills the hero and contact fields, draws the monogram, the placeholder line plates, nav underlines, the active case-study path segments, list markers, focus rings, selection and scrollbar. On cobalt, text is pure white.

### Neutral
- **Night** (night): body text on white, 2px structural rules between case studies and CV rows, the skills band background, the white button's hover fill and the code view of the brand plate.
- **Brand White** (white): the page ground and the frosted bar's base tint. Plates, tags and buttons that sit on cobalt use pure #FFFFFF instead, to read as paper on the field.
- **Slate** (slate): secondary text on white: metadata labels, descriptions, inactive nav links, inactive path segments.
- **Haze** (haze): secondary text on cobalt: the titles line, supporting copy, contact row labels, footer.
- **Night Mist** (night-mist): secondary text on the night band (skill lists, the "Also in the kit" line). Currently set as an inline literal, not a theme token.
- **Plate Tint** (tint): ground of placeholder plates and the empty portrait square; also daisyUI base-200.
- **Hairline** (line): 1px dividers on white (case-study steps, languages list), inactive 6px path bars, the construction grid lines; also daisyUI base-300.

### Named Rules
**The Field Rule.** Cobalt arrives as a whole field or as a line, never as a tinted card or a soft wash. If a section is cobalt, the whole section is cobalt, edge to edge.

**The One Blue Rule.** There is one chromatic colour. daisyUI's primary, accent and info all resolve to cobalt; status colours exist in the theme only for daisyUI's needs and do not appear in the design.

## Typography

**Display Font:** Anybody, variable width 50-150 (with Archivo, ui-sans-serif)
**Body Font:** Archivo, variable (with Segoe UI, ui-sans-serif)
**Label/Mono Font:** Anybody at 130% width for labels; ui-monospace / Cascadia Code / Consolas for code on the brand plate

**Character:** Anybody stretched wide and set heavy is the brand's voice: confident, graphic, close to a logotype. Archivo is the plain, sturdy reader underneath it. Both are self-hosted variable fonts in assets/fonts.

### Hierarchy
- **Display** (800, clamp(3.4rem, 8.2vw, 6rem), 0.9): the name in the hero only. Its width axis follows the pointer between 70% and the widest that fits its column, resting at 125%; it never wraps.
- **Headline** (800, clamp(2.25rem, 5.2vw, 4rem), 0.98): section titles. The contact close scales it to clamp(2.5rem, 7vw, 5.5rem); the three CV columns shrink it to clamp(1.9rem, 3.4vw, 2.6rem).
- **Title** (800, clamp(1.7rem, 3vw, 2.4rem), 1): employer names, skill stage names (at 140% width), the degree and languages (fixed 1.6rem).
- **Project Title** (800, clamp(1.6rem, 2.8vw, 2.3rem), 1.02, 120% width): case study names.
- **Contact value** (700, clamp(1.3rem, 3vw, 2.1rem), 1.1, 115% width): the email, phone and handles in the contact rows; breaks anywhere rather than overflowing.
- **Lead** (Archivo 500, clamp(1.5rem, 2.6vw, 2.05rem), 1.22): the one-line hero pitch, held to 24ch. A smaller 1.2-1.35rem lead opens About and Contact.
- **Body** (Archivo 400, 1.0625rem, 1.6): reading text, held to 46-64ch.
- **Label** (Anybody 700, 0.72rem, 0.08em, uppercase, 130% width): metadata set beside or under its subject: nav links, dates and disciplines, path segments, step names, contact row labels, the plate caption, the placeholder tag. Dates use tabular lining numerals.

### Named Rules
**The Wide Voice Rule.** Every display role is Anybody at 115% width or wider and weight 700-800, with tight negative tracking. Never set display type in Archivo or at normal width.

**The Label-Beside-Its-Subject Rule.** The small wide-caps label names the thing next to it (a date, a field, a stage). It never sits above a section title as a kicker.

## Layout

A single centred container (max 84rem) with fluid side gutters (clamp(1.25rem, 5vw, 4rem)) and a 12-column grid from 768px. Sections breathe on a fluid vertical rhythm (clamp(5rem, 10vw, 8.5rem)).

- **Hero:** full viewport height, cobalt, content vertically centred under the 4rem fixed bar. Text takes 7/12, the brand plate 5/12; below 768px the plate stacks under the text.
- **Case studies:** each study is a full-width row split 7/12 figure and 5/12 text, alternating sides (every second row flips). Rows are separated by a 2px night rule and padded clamp(2.5rem, 5vw, 4rem).
- **CV rows:** a 12rem metadata column (dates, duration) beside the content from 768px, 2.25rem vertical padding, 2px night rule on top.
- **Skills:** four stages on one horizontal 2px cobalt rail with square nodes; below 768px the rail turns vertical on the left.
- **Tools / Education / Languages:** three equal columns from 768px.
- **Contact:** headline across all 12 columns, then 5/12 copy and button beside 7/12 contact rows.
- Breakpoints in use: 640px (header Save as PDF button appears), 768px (grids engage, nav links replace the Menu dropdown), 1024px (portrait column narrows).
- Anchor jumps scroll smoothly with 5rem top padding, so headings clear the fixed bar.

## Elevation & Depth

Flat. There are no shadows and no gradients anywhere; daisyUI's depth and noise are both 0. Hierarchy comes from colour fields (cobalt, white, night), from 2px rules, and from type size. The one translucent layer is the fixed top bar: brand white at 74% with a 14px backdrop blur and 1.3 saturation, over a 1px rule of night at 10%.

### Named Rules
**The Flat Plate Rule.** Surfaces never lift. State is shown by colour inversion (a plate turning cobalt, a button turning night), never by shadow or movement in z.

## Shapes

Square. Every interface corner is 0: buttons, fields, the dropdown menu, plates, tags, nodes and the portrait slot. The structural line is 2px (rules, borders, outline buttons, the rail, the focus ring); 1px is reserved for quiet hairline dividers, and 6px bars mark the case-study path. Line drawings use miter joins and butt or square caps, matching the monogram. Drawings may depict rounded objects (a phone outline), but the interface itself has no radius.

### Named Rules
**The One Stroke Rule.** The monogram is one SVG path, `M20 80H30A10 10 0 0 0 40 70V20L60 55L80 20V80`, stroke-width 12, miter joins, no fill. Its miter peaks overshoot the 100-unit box, so it is always either scaled down inside its viewBox (the plate uses translate(10 17) scale(.8)) or given a padded viewBox (-8 -12 116 116 in the nav, footer and favicon).

## Components

### Buttons
Square, wide capitals, invert on hover.
- **Shape:** square corners (0), 2px border, 3.25rem tall; small size 2.4rem.
- **Primary:** cobalt fill, white text. Used on white (header Save as PDF, skip link).
- **White:** white fill, cobalt text, for the main action on cobalt; turns night with white text on hover.
- **Line white:** transparent with white border and text, the secondary action on cobalt; fills white with cobalt text on hover.
- **Outline night:** transparent with night border, on white; fills night on hover.
- **Arrow:** a drawn arrow inside the button slides 0.3rem right on hover.
- **Transitions:** colour, background and border at 0.25s on the snap ease.

### Brand Plate (signature)
A square white plate on the cobalt hero showing the monogram three ways, picked by a three-option switch below it.
- **Mark:** the monogram at stroke 12 in cobalt over the faint hairline construction grid; on first load it draws itself (1.8s, 0.25s delay).
- **Grid:** the stroke thins to 0.9 and the rest of the construction fades in over the grid: dashed cobalt axes, square-ish nodes, the bowl circle and small monospace annotations.
- **Code:** a night panel with the path's real SVG source, syntax coloured in cobalt-tinted lilacs.
- **Switch:** joined square options, transparent with white text and a 55% white border; the checked option is white with cobalt text.
- Caption bottom right in the label voice, on a white backing so it sits clear of the grid (transparent in Code view).

### Case Study
- **Figure:** 16:10 plate, tint ground, a single-stroke line drawing in cobalt (2px, non-scaling) with a few solid cobalt blocks. On hovering the study, the plate inverts: cobalt ground, white lines (0.45s).
- **Placeholder tag:** white chip bottom left, night text, label voice, reading "Placeholder image".
- **Title and label:** the project title comes first; the discipline and year follow under it in the label voice, never above it.
- **Path meter:** four equal segments (Brand, Print, Screen, Code), each a 6px top bar; segments the project used are cobalt with night text, the rest hairline with slate text.
- **Disclosure:** "Read the case study" in cobalt label voice with a drawn plus that rotates 45 degrees when open; steps listed in a 6.5rem label column with hairline dividers.

### Navigation
- **Bar:** fixed, frosted (see Elevation), 4rem tall. Left: the monogram in a cobalt square with "Jenny M." in the display voice. Right: label-voice links and a small primary Save as PDF button.
- **Links:** slate, turning night on hover or when their section is in view; a 2px cobalt underline grows from the left (0.4s).
- **Mobile:** below 768px the links collapse into a "Menu" ghost button that opens a square dropdown with a 2px night border, including Save as PDF.

### Contact Rows
Four rows stacked in a fixed order: Email, Phone, LinkedIn, GitHub. Each row with a real detail is a whole link (only Email for now); a row still showing XXXXX is a plain row with no link and no arrow until its real detail arrives. Each row has a 1.6rem line icon (square caps, miter joins), the label in haze above the value in the contact-value voice, and an arrow on the right. 2px white-at-35% rules separate the rows and close the list. On hover the value underlines (2px) and the arrow slides 0.4rem.

### Dark Mode and the Day/Night Switch
- **Mode:** `html[data-mode="dark"]` swaps the tokens: ground #0B0C17, text #ECEDF7, slate #A4A7C2, tint #161935, line #2A2D4A, band #161830. Cobalt fields, the white brand plate and the code panel stay the same in both modes. The first visit follows the system setting; the choice is then remembered in localStorage. Print always uses the light tokens.
- **Switch (user's own reference image):** a pill in the nav bar. Day shows a sun knob on the left, a blue sky with soft rings and clouds. Night shows a moon knob with craters on the right, a navy sky with rings and stars. The knob slides with a small spring; the sun turns into the moon. This is the one place the page allows rounded shapes, soft shadows and gradients, because the user asked for this exact look. It is a `button role="switch"` with `aria-checked`.

### Skills Rail
On the night band: a 2px cobalt line with 1.4rem square nodes outlined in cobalt; the last node (Code) is filled cobalt. Stage names in the title voice at 140% width, lists in night mist.

## Do's and Don'ts

### Do:
- **Do** keep the frosted see-through top bar: white at 74%, 14px blur, 1px night-at-10% rule.
- **Do** keep the four contact rows stacked in the order Email, Phone, LinkedIn, GitHub, inside the cobalt contact close.
- **Do** wire every Save as PDF button to print (`data-print`), and check the A4 print stylesheet whenever the screen design changes.
- **Do** theme daisyUI as "jm" (radius 0, depth 0, noise 0, 2px border), never a stock theme.
- **Do** put any rule that must beat daisyUI's own button colours (the white buttons, the plate switch) unlayered in src/site.css; rules inside `@layer components` lose to daisyUI.
- **Do** draw every missing image as a single-stroke line plate in cobalt on tint, with an honest "Placeholder image" tag.
- **Do** draw the JM monogram only from its one path (`M20 80H30A10 10 0 0 0 40 70V20L60 55L80 20V80`, stroke-width 12), and scale it or pad its viewBox so the miter peaks are not clipped.
- **Do** run `npm run build` after editing src/site.css and commit the built assets/site.css; Cloudflare does not run a build.
- **Do** show state by inversion (cobalt to white, white to night) on the shared snap ease, cubic-bezier(.2, .9, .1, 1).
- **Do** honour reduced motion: no self-drawing mark, no pointer-driven width, no smooth scrolling.

### Don't:
- **Don't** use stock images or photos in place of missing work.
- **Don't** add shadows or gradients to any surface.
- **Don't** round interface corners.
- **Don't** introduce a second chromatic colour; status colours stay out of the design.
- **Don't** place a small wide-caps label above a section title as a kicker.
- **Don't** make the screen design look like a printed page; print is its own stylesheet.
