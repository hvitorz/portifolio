---
name: Vítor Hugo · Portfólio
description: A split-flap departures board that shows an AI Trainer's agents and career as live rows.
colors:
  housing: "#0b0b0c"
  panel: "#131417"
  panel-2: "#17181b"
  edge: "#27282d"
  edge-soft: "#1e1f23"
  flap-top: "#25262b"
  flap-bot: "#1d1e22"
  hinge: "#050506"
  ink: "#ece7da"
  ink-dim: "#b0ab9e"
  ink-faint: "#8f8b80"
  signal: "#f6c230"
  signal-deep: "#e0ab17"
  signal-bright: "#ffd24d"
  on-signal: "#0b0b0c"
  on-signal-dim: "#3d300a"
  alarm: "#8a1c0b"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.35rem, 1.1rem + 6.2vw, 6rem)"
    fontWeight: 800
    lineHeight: 1
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 1.6rem + 3vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "0.01em"
  section-flap:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.45rem, 1rem + 1.9vw, 2.35rem)"
    fontWeight: 800
    lineHeight: 1
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.9rem, 1.4rem + 2vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "0.02em"
  row-title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.25rem, 1rem + 0.8vw, 1.65rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "0.01em"
  lede:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 1.05rem + 0.9vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
    letterSpacing: "0.13em"
  status:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 800
    letterSpacing: "0.1em"
  button:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.05em"
  mono:
    fontFamily: "ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "0.88em"
rounded:
  plate: "3px"
  control: "4px"
  board: "6px"
spacing:
  space-1: "0.25rem"
  space-2: "0.5rem"
  space-3: "0.75rem"
  space-4: "1rem"
  space-5: "1.5rem"
  space-6: "2rem"
  space-7: "3rem"
  space-8: "clamp(4rem, 3rem + 4vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.25rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.signal-bright}"
    textColor: "{colors.on-signal}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.25rem"
    height: "3rem"
  button-ghost-hover:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
  button-ink:
    backgroundColor: "{colors.on-signal}"
    textColor: "{colors.signal}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.25rem"
    height: "3rem"
  chip:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: "0.3rem 0.65rem"
  status-plate:
    backgroundColor: "{colors.flap-bot}"
    textColor: "{colors.ink-dim}"
    typography: "{typography.status}"
    rounded: "{rounded.plate}"
    padding: "0.3rem 0.6rem"
  status-plate-live:
    backgroundColor: "{colors.flap-bot}"
    textColor: "{colors.signal}"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-dim}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.7rem"
  nav-link-active:
    textColor: "{colors.signal}"
  input-on-plate:
    backgroundColor: "#121316"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.8rem 0.9rem"
---

# Design System: Vítor Hugo · Portfólio

## Overview

**Creative North Star: "The Departures Board"**

The whole site is a split-flap departures board in a matte black housing. Identity, career and proof are posted as rows on that board: a name and a role in flap cells, a data strip of location and status, experience as departures with a period, a role, an operator and a status plate. The board is the system; everything else (prose, screenshots, diagrams) is mounted inside its housing or between its panels.

Density is that of a station board read from across a hall: big condensed letterforms, tracked uppercase column headers, thin edge rules between rows, and long runs of calm dark surface. Signal yellow, the yellow of the official photo, is the board's lamp. It lights only what is live right now and the one action that matters, and it floods exactly once, as the full-bleed contact plate.

Motion is mechanical and singular: characters spin through the flap alphabet and land on the real text, once per heading, on load for the hero and on first entry for section heads. With reduced motion the text is simply fixed.

**Key Characteristics:**
- Matte black housing, charcoal flap cells split by a dark hinge line, off-white characters.
- Signal yellow reserved for live state, the primary action and focus.
- States are named words on plates (ATUAL, CONCLUÍDO, EM CURSO), never color alone.
- Big Shoulders Display for everything the board prints; Atkinson Hyperlegible for everything a person reads at length.
- Rows and columns with tracked uppercase headers; content lives in grids, not cards.

## Colors

A near-black ladder of housing, panels and flap faces carrying warm off-white ink, with one signal yellow that means "live".

### Primary
- **Signal Yellow** (`signal`): the board's lamp. Live status text and lamps, the current role row, the hero role line, the active nav link, the primary button, live nodes in flow diagrams, focus outlines, text selection, and the full-bleed contact plate.
- **Pressed Signal** (`signal-deep`): the darker yellow kept in the token set for pressed or shaded yellow surfaces.
- **Lit Signal** (`signal-bright`): hover state of the primary button only.

### Neutral
- **Matte Housing** (`housing`): page background, topbar base, and the dark ink used on the yellow plate (`on-signal` shares this value).
- **Board Panel** (`panel`): the board housing surface (hero board, fact sheet, timeline, row lists), thumbnails, diagram frames.
- **Raised Panel** (`panel-2`): column-header strip, chips, and the hover surface for ghost buttons and rows.
- **Flap Top / Flap Bottom** (`flap-top`, `flap-bot`): the two halves of every flap cell, and the face of status plates and diagram nodes.
- **Hinge** (`hinge`): the 1px line splitting each flap cell at its middle.
- **Board Edge** (`edge`): 1px borders around boards and between data cells. **Soft Edge** (`edge-soft`): row separators inside boards, topbar and footer rules.
- **Warm Ink** (`ink`): primary text and flap characters. **Dim Ink** (`ink-dim`): secondary prose, organisations, dates. **Faint Ink** (`ink-faint`): column headers, data labels, meta lines.
- **Plate Shadow Ink** (`on-signal-dim`): pending form status text on the yellow plate.
- **Alarm** (`alarm`): invalid-field border and ring on the yellow plate.

### Named Rules
**The Lamp Rule.** Yellow means live: what is current now, the one primary action, or keyboard focus. A past role, a finished course or a decorative accent never gets yellow.

**The One Plate Rule.** Yellow floods a surface exactly once per page, as the full-bleed contact plate. Inside that plate the roles invert: housing black becomes ink, and ink buttons carry yellow text.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow, sans-serif)
**Body Font:** Atkinson Hyperlegible (with system-ui, sans-serif)
**Label/Mono Font:** ui-monospace / Cascadia Mono / Consolas, for inline `code` only

**Character:** A condensed station-signage face prints everything the board shows, always uppercase; a legibility-first humanist sans carries every sentence a person reads. The two never swap roles.

### Hierarchy
- **Display** (800, `clamp(2.35rem, 1.1rem + 6.2vw, 6rem)`, 1): the name row in hero flap cells.
- **Headline** (800, `clamp(2.4rem, 1.6rem + 3vw, 4.25rem)`, 0.95): the flagship project title.
- **Section flap** (800, `clamp(1.45rem, 1rem + 1.9vw, 2.35rem)`, 1): section headings, always rendered as flap cells.
- **Title** (800, `clamp(1.9rem, 1.4rem + 2vw, 2.6rem)`, 1.02): secondary project titles and sub-headings.
- **Row title** (800, `clamp(1.25rem, 1rem + 0.8vw, 1.65rem)`, 1.05): the main cell of a board row (role, degree, certificate).
- **Lede** (400, `clamp(1.3rem, 1.05rem + 0.9vw, 1.75rem)`, 1.4): the opening sentence of a section, 30–44ch.
- **Body** (400, 1.0625rem, 1.6): prose, max 58–70ch, mostly in Dim Ink.
- **Label** (700, 0.85–0.95rem, 0.13–0.14em tracking, uppercase, Faint Ink): column headers, data-strip labels, fact-sheet keys.
- **Status** (800, 0.95rem, 0.1em tracking, uppercase): status plates and status words.

### Named Rules
**The Signage Rule.** Big Shoulders is always uppercase and always the voice of the board: names, roles, headers, statuses, buttons. Prose sentences are never set in it; the only exception is a status line the board prints itself, such as the form result.

**The Tabular Clock Rule.** Dates, periods and the clock use tabular numerals so rows align like a timetable.

## Layout

A single centered column, `min(100% - 2 × clamp(1rem, 4vw, 2.5rem), 1240px)`. Sections are separated by the largest spacing step (`space-8`) with no dividers between them; the board panels themselves carry the structure. The flagship screenshot is the one element that breaks the column, running edge to edge on a darker band (max 1600px stage).

Board rows share one column grammar: a fixed 11.5rem period column, a flexible main column, then organisation and status columns. The fact sheet uses a 6.5rem key column. Two-column splits (about, project intro, project detail, contact) collapse to one column at 860px; the four-cell data strip becomes 2×2 at 760px; board rows restack at 640px with the period and status on one line and the main cell below. The nav becomes a horizontally scrolling strip below the brand at 860px, with a fade mask at its right edge.

Spacing follows the `space-1`…`space-8` scale (4px base, then 24/32/48px, then fluid 64–112px).

## Elevation & Depth

Depth is physical and low: the board is a housing, not a floating card. Panels sit on the housing with a 1px edge, a faint top-light inset and a long, soft drop below; flap cells carry a tiny contact shadow and an inner top highlight. There is no hover lift on surfaces; only buttons nudge up 1px.

### Shadow Vocabulary
- **Board housing** (`box-shadow: 0 1px 0 rgb(255 255 255 / 0.03) inset, 0 18px 40px -24px rgb(0 0 0 / 0.9)`): every `.board` panel.
- **Flap cell** (`box-shadow: 0 0.04em 0.08em rgb(0 0 0 / 0.6), inset 0 1px 0 rgb(255 255 255 / 0.04)`): each character cell.
- **Screenshot stage** (`box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.95)`): the flagship screenshot frame only.

### Named Rules
**The Housing Rule.** Shadows describe a physical board mounted in a dark hall: inset top-light plus a soft fall below. Never a blurred glow or a colored drop shadow; the live lamp's thin 2px halo ring is the one colored ring.

## Shapes

Tight, machined corners: 3px for small plates (chips, status plates, code), 4px for controls (buttons, inputs, nav links, photo cell), 6px for board panels and the screenshot frame. Flap cells round at 0.07em of their own size. Every flap cell is split horizontally by a 1px hinge line; the brand mark and the bullet ticks repeat that split as a two-tone square. Borders are 1px edges on the dark side and 2px solid ink on the yellow plate. The photo locks into the board grid as a square cell, never free-floating.

## Components

### Split-flap cells (signature)
Each character sits in its own cell (0.74em × 1.18em) with a two-tone face (Flap Top over Flap Bottom), a hinge line at the middle and the character in Warm Ink. Separators (`|`) get a narrower cell. Variants: live (characters in Signal Yellow), ink (darker cell, yellow characters, used on the yellow plate). On load, or when a section head first enters the viewport, each cell spins through the flap alphabet at 55ms per step, with a 90ms falling top leaf per tick and an 18ms stagger per cell, then lands on the real character. It runs once. Visible text is aria-hidden with a screen-reader copy alongside.

### Buttons
- **Shape:** machined corners (4px), min-height 3rem, padding 0.7rem 1.25rem, uppercase signage type with an optional 1.1em inline SVG icon.
- **Primary:** Signal Yellow plate with housing-black text; hover brightens to Lit Signal.
- **Ghost:** transparent with a mid-grey 1px border and Warm Ink text; hover lifts the border to Dim Ink and fills with Raised Panel.
- **Ink:** housing black with yellow text, used only on the yellow plate.
- **Hover / Focus:** 1px upward nudge on hover (180ms, `cubic-bezier(0.16, 1, 0.3, 1)`); 2px Signal Yellow focus outline at 3px offset (ink outline on the yellow plate). Disabled drops to 60% opacity with a progress cursor.

### Status plates
A small flap-faced plate (Flap Bottom, 1px edge, 3px radius) holding an uppercase status word in Dim Ink. The live variant turns the word yellow, tints the border toward yellow, and leads with a pulsing lamp dot (2.4s). Row lists use the same words without the plate.

### Board rows
Board panels hold rows separated by Soft Edge rules, on the shared period / main / organisation / status grid. The timeline variant has a Raised Panel column-header strip and rows that expand (native disclosure) to reveal Dim Ink prose indented to the main column; hover fills the row with Raised Panel. The current row is open by default.

### Chips
Raised Panel fill, 1px Board Edge, 3px radius, 0.92rem body type in Warm Ink; a quiet variant drops to 0.85rem Dim Ink. Static tags only, never interactive.

### Inputs / Fields
Live only on the yellow plate: dark field (#121316) with a matching 2px border, 4px radius, Warm Ink text and a yellow caret; uppercase signage labels above in housing black. Focus swaps the border to Warm Ink with a 3px housing-black ring. Invalid sets an Alarm border and ring and moves focus to the first invalid field. The form result prints itself as an uppercase status line under the button.

### Navigation
Sticky translucent topbar (housing at 80% with a 10px blur) with a flap-cell brand mark. Links are uppercase signage in Dim Ink; hover brightens to Warm Ink on a Raised Panel fill; the section in view turns Signal Yellow.

### Screenshot gallery
One full-bleed darker band holding a large framed screenshot and a row of thumbnail buttons (Board Panel, 1px edge, small uppercase label). The selected thumbnail gets a Signal Yellow border and label; swapping fades the main image to 25% for 240ms.

## Do's and Don'ts

### Do:
- **Do** post content as board rows with a fixed period column and a named status, the way a departures board posts a flight.
- **Do** keep Signal Yellow for what is live now, the single primary action and focus (The Lamp Rule).
- **Do** write every state as an uppercase word (ATUAL, CONCLUÍDO, EM CURSO); a lamp dot may accompany it but never replaces it.
- **Do** render section headings as flap cells, with a screen-reader copy and the spin played once; show fixed text under `prefers-reduced-motion`.
- **Do** set prose in Atkinson Hyperlegible at 1.0625rem / 1.6 in Dim Ink, capped near 70ch.
- **Do** use inline SVG icons that inherit `currentColor`.

### Don't:
- **Don't** flood a second surface with yellow; the contact plate is the only full-bleed yellow (The One Plate Rule).
- **Don't** set prose in Big Shoulders Display or use it in lowercase; only board-printed status lines may run as sentences.
- **Don't** replay the flap spin on scroll-back or hover; it plays once per heading.
- **Don't** let the photo float outside the board grid; it is a square cell in the hero row.
- **Don't** use blurred glows or colored drop shadows; depth is housing inset plus a soft drop (The Housing Rule).
