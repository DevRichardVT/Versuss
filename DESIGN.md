---
name: Versuss
description: Digital presence management shown as an editing table, a contact sheet of real work with the frames worth showing circled in grease pencil.
colors:
  film-base: "#141210"
  rebate: "#0b0a09"
  frame-dark: "#1b1815"
  fog-hi: "#2a2420"
  fog-lo: "#1a1613"
  edge-amber: "#c99a45"
  linen: "#ebe4dc"
  paper-bright: "#f5f0ea"
  paper-edge: "#d9cfc3"
  carbon: "#25211e"
  carbon-lift: "#3a342f"
  ink-muted: "#5a514a"
  dusk-blue: "#48578e"
  rich-mahogany: "#301015"
  pencil-red: "#c23b44"
  pencil-red-light: "#e0666d"
  pencil-red-ink: "#a3202a"
  pencil-blue: "#7486cc"
  shadow-deep: "#050403"
typography:
  display:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 0.9rem + 2.6vw, 3.7rem)"
    fontWeight: 300
    lineHeight: 1.03
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.95rem, 1.3rem + 2.3vw, 3.6rem)"
    fontWeight: 300
    lineHeight: 1.06
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.2rem, 1.02rem + 0.7vw, 1.6rem)"
    fontWeight: 300
    lineHeight: 1.2
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.62
  small:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1.5
  edge-print:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "10.5px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.12em"
    fontFeature: "\"tnum\""
  hand:
    fontFamily: "Covered By Your Grace, Segoe Print, cursive"
    fontSize: "clamp(1.55rem, 1.25rem + 0.9vw, 2.15rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.01em"
rounded:
  none: "0px"
  pill: "999px"
  disc: "50%"
spacing:
  xs: "12px"
  s: "16px"
  m: "24px"
  l: "40px"
  xl: "64px"
  section: "clamp(80px, 8vw, 128px)"
  gutter: "clamp(16px, 4.6vw, 72px)"
  col-gap: "clamp(20px, 2.4vw, 36px)"
  perf: "26px"
  pitch: "208px"
components:
  button-primary:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.linen}"
    rounded: "{rounded.pill}"
    padding: "0 22px 0 28px"
    height: "54px"
  button-primary-hover:
    backgroundColor: "{colors.carbon-lift}"
  button-paper:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.pill}"
    padding: "0 22px 0 28px"
    height: "54px"
  button-paper-hover:
    backgroundColor: "{colors.paper-bright}"
  button-small:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.linen}"
    rounded: "{rounded.pill}"
    padding: "0 14px 0 20px"
    height: "42px"
  slip:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.none}"
    padding: "clamp(26px, 3.2vw, 52px)"
  calendar-sheet:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.none}"
    padding: "clamp(24px, 3vw, 44px)"
  film-frame:
    backgroundColor: "{colors.frame-dark}"
    rounded: "{rounded.none}"
  header-compact:
    backgroundColor: "{colors.rebate}"
    textColor: "{colors.linen}"
    height: "64px"
  whatsapp-fab:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.disc}"
    size: "58px"
---

# Design System: Versuss

## Overview

**Creative North Star: "Folha de contato"**

The page is a photographic contact sheet laid on an editing table. The ground is near-black film base with a faint static grain; 35mm strips with sprocket holes and amber edge print run across it, carrying real stills from client work, desaturated to sepia. Copy never sits directly on the film: it lives on linen paper slips laid over the sheet, each turned a fraction of a degree by hand and lifted by a soft drop. The only saturated colour in the system is grease pencil: mahogany-red and dusk-blue loops, ticks, strikes, arrows and short handwritten notes that mark what deserves to be shown.

Everything sits on the sheet's register: a 12-column grid with a frame row of eight perforations, drawn as a hairline guide on wide screens and bounded by perforated rails whose amber numerals keep a single running frame count from hero to close. Density is calm and editorial; the motion is physical (strips advance in, slips settle, pencil draws itself on), never decorative.

The brand symbol, two overlapping rings, appears only as two hand-drawn loops (a mahogany ring and a dusk ring shifted right), never as solid circles or a CSS shape.

**Key Characteristics:**
- Film-base dark ground with baked grain; sepia stills in 3:2 frames on perforated strips.
- Linen slips carry all set copy; slightly rotated, softly shadowed, square-cornered.
- Grease pencil (SVG paths, roughened by a shared filter) is the one saturated voice.
- Figtree light (300) for headings with one heavy (800) phrase; a marker hand only for pencil notes.
- Amber edge print as a running frame count on rails and strips.

## Colors

A near-monochrome warm darkroom palette (film, rebate, linen, carbon) with two grease-pencil hues and one amber print colour as the only chroma.

### Primary
- **Grease-Pencil Mahogany Red** (pencil-red on film, pencil-red-ink on linen, pencil-red-light for handwriting on film): rings, ticks, strikes, underlines and handwritten notes. The brand's Rich Mahogany translated into a wax pencil that stays visible on both film and paper. Also the text-selection colour.

### Secondary
- **Grease-Pencil Dusk** (pencil-blue on film; the brand dusk-blue on linen): the second ring of the double-ring symbol, act numerals in the method programme, the focus outline everywhere.

### Tertiary
- **Edge-Print Amber** (edge-amber): frame numbers, the "VERSUSS 400" maker print and frame arrows on rails and strips. Never body copy, never a fill.

### Neutral
- **Film Base** (film-base): the page ground, carrying the static grain.
- **Rebate** (rebate): strip and rail bodies, the compact header band, scrollbar track.
- **Unexposed Frame** (frame-dark, fog-hi, fog-lo): behind stills before they paint; the fogged empty frame with a faint amber light leak.
- **Linen** (linen): every slip, the paper-tone pill, the FAB disc, the loupe's ring.
- **Bright Paper** (paper-bright): the calendar sheet and the paper pill's hover, a whiter sheet among the linen.
- **Carbon** (carbon): ink on paper and the primary pill; carbon-lift is its hover.
- **Muted Ink** (ink-muted): secondary text on linen (6.1:1).
- **Rich Mahogany** (rich-mahogany): brand core colour, held in the palette; on screen it is expressed through the pencil reds.

### Named Rules
**The Only-Pencil-Is-Saturated Rule.** Grease pencil is the only warm saturated colour on the page. Photography is sepia-desaturated (sepia 0.5, saturate 0.55) so the pencil reads as the editor's mark.

**The Paper-Remaps-Pencil Rule.** On linen or bright paper, red pencil switches to pencil-red-ink and blue pencil to dusk-blue; on the carbon pill the arrow keeps pencil-red-light. Pencil on film uses pencil-red, pencil-red-light and pencil-blue. Each surface sets these remaps once; components inherit them.

## Typography

**Display Font:** Figtree (with ui-sans-serif, system-ui)
**Body Font:** Figtree
**Hand Font:** Covered By Your Grace (with Segoe Print, cursive)

**Character:** A light, open sans set like a printed caption, interrupted by one heavy phrase and by a hurried marker hand that belongs to the person editing the sheet.

### Hierarchy
- **Display** (300, clamp 2.1rem to 3.7rem, 1.03, -0.025em): the hero question on its slip; one phrase in 800 with a pencil underline.
- **Headline** (300, clamp 1.95rem to 3.6rem, 1.06, -0.022em): section titles on slips; one phrase in 800. Act titles in the programme run larger (up to 3.9rem, line-height 1).
- **Title** (300 on film, 800 on the calendar sheet, clamp 1.2rem to 1.6rem): small heads such as the comments label and the calendar title.
- **Body** (400, 1.0625rem, 1.62): slip copy in muted ink, max 62ch; strong runs go to 700 in full ink.
- **Small** (0.95rem): nav links (500), legends and comment meta.
- **Edge print** (700, 10.5px, 0.12em tracking, tabular numerals; 0.32em for the maker print): amber, on rails and strips only.
- **Hand** (400, clamp 1.55rem to 2.15rem, never under 24px): pencil notes only.

### Named Rules
**The One-Bold-Phrase Rule.** Headings are set at 300; exactly one phrase per heading goes to 800. Never a whole heading in bold.

**The Hand-Is-Pencil Rule.** The marker face is only ever a pencil note on or beside a mark. It never sets headings, body, labels or buttons, and never drops below 24px.

## Layout

The page is one continuous sheet. Below the hero, every section shares the film ground; sections pad by clamp(80px, 8vw, 128px), and the seam between two adjacent sections drops to 55% of that. Content sits in a container of min(100% - 2 x gutter, 1320px) with a fluid gutter of clamp(16px, 4.6vw, 72px).

The register is a 12-column grid (column gap clamp(20px, 2.4vw, 36px)) with a frame row of eight perforations (perf 26px, 20px under 860px; pitch = 8 perfs). Section compositions place copy slips on columns 1-5 and the working object (programme, calendar) on 7-12; comment slips span four columns and the second row steps one column in, vertical steps in quarters of a frame row. On wide screens a hairline register (linen at 5.5%) marks every column start and frame row, and perforated rails (26-38px) frame the container with amber running frame numbers. Under 860px the rails shrink to 11px and the register and numerals hide (the count still runs).

The hero is full-bleed: three strips of six frames, each starting mid-frame, frame width sized so three strips fit the viewport; the slip lies over the left half. On phones (760px and under) the hero becomes a column: strip, slip, strip, each strip clipped to the screen and shifted to centre its key frame.

Breakpoints are literal in media queries: 1100 (laptop), 960 (grid collapses to one column), 860 (tablet), 760 (hero column), 600 (phone), 380 (small phone).

## Elevation & Depth

Depth is physical: paper lying on film. Slips, tags and the calendar sheet carry one soft two-part drop; strips sit a little above the table with their own long shadow; nothing uses hard offsets, glows or blur.

### Shadow Vocabulary
- **Slip drop** (`0 1px 1px shadow-deep 40%, 0 26px 44px -22px shadow-deep 85%`): every paper slip, tag and the calendar sheet.
- **Strip lift** (`inset 0 1px 0 linen 6%, 0 22px 36px -20px shadow-deep`): film strips on the table.
- **Pill drop** (`0 14px 24px -14px shadow-deep`): the default and large pill; the small pill is flat.
- **Disc drop** (`0 16px 28px -12px shadow-deep`, `0 8px 16px -8px` for the play badge): the FAB and badges.
- **Loupe** (`0 0 0 2px linen 82%, 0 0 0 7px rebate 70%, 0 28px 44px -16px shadow-deep`): the magnifier glass.

### Named Rules
**The Hand-Placed Rule.** Paper is turned, never straight: slips rotate between -1.2deg and 0.6deg, small tags and notes up to 3-6deg. Film and frames are never rotated.

## Shapes

Paper and film are square-cornered (0 radius): slips, sheets, frames and strips. Round forms are reserved for things that are round in the room: pills for actions (999px), discs for the FAB, play badge and avatars (50%), the loupe glass. Perforations are small rounded rectangles in a repeating SVG. Pencil marks are open hand-drawn paths with round caps and joins, a slight spiral and an overshoot where the loop closes; two rings are never identical (each shape ships two hands).

## Components

### Buttons
Tactile pills that feel like a carbon or linen tab on the table.
- **Shape:** full pill (999px).
- **Primary (ink):** carbon with linen text, 700 weight, 54px tall; trailing hand-drawn pencil arrow in pencil-red-light.
- **Paper tone:** linen with carbon text; its arrow takes dusk-blue.
- **Sizes:** small 42px (flat, used in the header), large 64px (closing).
- **Hover / Focus:** background lifts (carbon-lift or paper-bright), the arrow slides 4px, and a pencil loop draws itself around the pill (520ms pencil ease). Focus-visible draws the same loop plus the dusk outline. Active presses down 1px.

### Cards / Containers (Slips)
- **Corner Style:** square.
- **Background:** linen; the calendar sheet uses bright paper.
- **Shadow Strategy:** slip drop.
- **Rotation:** -1.2deg to 0.6deg.
- **Internal Padding:** clamp(26px, 3.2vw, 52px); comment slips 24px 22px 18px.
- Each slip remaps the pencil to its on-paper inks.

### Navigation
Fixed 64px bar, transparent at rest over the hero; once scrolled it becomes a rebate band whose lower edge is a 9px perforated rail. Wordmark left (118-160px); text links in Figtree 500 at 0.95rem, linen, with a pencil underline drawn on hover or focus; the small ink pill on the right. Text links hide at 600px; at 380px the pill drops its arrow.

### Film Strip (signature)
A rebate band with top and bottom perforation rails, 3:2 frames in sepia, amber edge print below each frame (running frame number, frame arrow) and the "VERSUSS 400" maker print on the top rail. Blank frames are fogged base with a faint amber light leak. In the hero, strips advance in from the right once, staggered 90ms.

### Grease-Pencil Marks (signature)
Ring (frame, round, pill shapes, two hands each), DoubleRing (the brand symbol: red loop plus dusk loop shifted 11%/3%), Check, Cross, arrows, underlines and strikes. All are SVG paths with pathLength 1 and a shared roughening filter. At rest they are drawn; motion only draws them in (900-1000ms, pencil ease, staggered 80ms), so reduced motion and no-JS show every mark.

### Frame Video and Loupe
Circled frames play their video in place behind a linen play badge (40px disc); muted loops carry a pause control. On pointer devices a loupe ring follows the cursor over the hero sheet and magnifies the frames.

### WhatsApp FAB
A 58px linen disc with carbon glyph, fixed bottom-right, circled by the double-ring drawn in after load. Hover lifts 3px.

## Do's and Don'ts

### Do:
- **Do** put all set copy on a linen slip, turned between -1.2deg and 0.6deg, with the slip drop.
- **Do** set headings at Figtree 300 with exactly one phrase at 800.
- **Do** mark emphasis with grease pencil (ring, underline, tick, strike) drawn as SVG paths with pathLength 1.
- **Do** remap pencil colours per surface: pencil-red-ink and dusk-blue on paper; pencil-red, pencil-red-light and pencil-blue on film.
- **Do** keep photography sepia-desaturated in 3:2 frames on perforated strips, numbered by the running amber frame count.
- **Do** snap compositions to the 12-column register and quarter frame rows.
- **Do** keep every mark visible at rest; motion only animates it in.

### Don't:
- **Don't** use solid circles, CSS circles or alternating Carbon/Linen fields for the brand symbol; the rings are hand-drawn loops.
- **Don't** introduce a saturated colour other than grease pencil; amber is print only.
- **Don't** use the marker hand for set text or below 24px.
- **Don't** round the corners of paper, frames or strips.
- **Don't** place body copy directly on the film ground; on film, only titles, one-line captions, links, edge print and pencil.
- **Don't** use hard offset shadows or glows; paper casts one soft drop.
