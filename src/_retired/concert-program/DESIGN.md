---
name: Delaware Community Chorus
description: The concert program a patron is handed at the door, set as a web page.
colors:
  ink: "#012a44"
  ink-soft: "#33526a"
  ink-pressed: "#0b3c5e"
  paper: "#fbfbf9"
  paper-shade: "#eef0f0"
  rule: "#b9c3cb"
  table: "#cdd3d8"
  on-stock: "#ffffff"
  on-stock-soft: "#c4d4e2"
  spine-purple: "#844198"
  spine-pink: "#ce306c"
  spine-teal: "#3197ad"
  spine-green: "#8bbf42"
  stock-purple: "#6b2f7e"
  stock-pink: "#a8204f"
typography:
  display:
    fontFamily: "Bodoni Moda Variable, Bodoni 72, Didot, serif"
    fontSize: "clamp(3.1rem, 1.7rem + 4vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bodoni Moda Variable, Bodoni 72, Didot, serif"
    fontSize: "clamp(2.2rem, 1.7rem + 2.2vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Bodoni Moda Variable, Bodoni 72, Didot, serif"
    fontSize: "clamp(1.7rem, 1.45rem + 1.1vw, 2.35rem)"
    fontWeight: 600
    lineHeight: 1.08
  work:
    fontFamily: "Bodoni Moda Variable, Bodoni 72, Didot, serif"
    fontSize: "clamp(1.3rem, 1.2rem + 0.45vw, 1.55rem)"
    fontWeight: 500
    lineHeight: 1.25
  lede:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 1.2rem + 0.45vw, 1.55rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.13rem + 0.25vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.55
  rule-head:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.13rem + 0.25vw, 1.3125rem)"
    fontWeight: 700
    letterSpacing: "0.01em"
  label:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.1rem + 0.1vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  ticket: "2px"
spacing:
  space-1: "0.5rem"
  space-2: "1rem"
  space-3: "1.5rem"
  space-4: "2.5rem"
  space-5: "4rem"
  page-pad: "clamp(1.25rem, 0.6rem + 3.4vw, 4.25rem)"
components:
  button-ticket:
    backgroundColor: "{colors.spine-green}"
    textColor: "{colors.ink}"
    typography: "{typography.rule-head}"
    rounded: "{rounded.ticket}"
    padding: "0.8rem 1.5rem"
    height: "3.25rem"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.on-stock}"
    typography: "{typography.rule-head}"
    rounded: "{rounded.ticket}"
    padding: "0.8rem 1.5rem"
    height: "3.25rem"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-stock}"
    typography: "{typography.rule-head}"
    rounded: "{rounded.ticket}"
    padding: "0.8rem 1.5rem"
    height: "3.25rem"
  button-ink-hover:
    backgroundColor: "{colors.ink-pressed}"
    textColor: "{colors.on-stock}"
---

# Design System: Delaware Community Chorus

## Overview

**Creative North Star: "The Concert Program"**

The site is the printed program a patron is handed at the door: a colored card-stock cover announcing the next concert, inside pages of bright uncoated paper typeset in navy ink, and a card-stock back cover carrying the chorus's particulars. On desktop the program lies open on a cool grey table as two-page spreads with a soft drop shadow and fold shading at the spine; on mobile the pages stack edge to edge and the table disappears. Every device on the page has a print precedent: running heads, folios, dot leaders, ruled section heads, a four-color binding stripe, ticket-box buttons.

Density is a program's: generous type (body never below about 19px), long single columns capped near 52ch, facts set as tables rather than paragraphs. Expression comes from the Bodoni display face and the card stock color; everything a reader has to act on is in Atkinson Hyperlegible Next, chosen for an older, low-vision-sensitive audience. Brand color is rationed: it lives on the cover stock, the spine stripe, and status marks, never as decoration on the inside pages.

The world refuses the nonprofit template: no hero photo with overlaid text, no value-prop card grids, no host-credit footer.

**Key Characteristics:**
- One object: cover, inside spreads, back cover, in reading order.
- Card stock outside (per-concert color), paper inside, navy ink throughout.
- Four-color brand spine binds the covers.
- Program typesetting: running head, folio, dot leaders, 2px ruled heads.
- Ticket-box buttons: square rectangles with an inset hairline.
- A single authored motion: the program opens.

## Colors

Navy ink on near-white paper, framed by saturated card stock and a four-ink stripe lifted from the logo.

### Primary
- **Brand Navy Ink** (ink): all text on paper, the default card stock (winter), the focus ring on paper, the ink button, the 2px rule above section heads, and `theme-color`.

### Secondary
- **Card Stocks**: the cover is printed on one of four stocks chosen per concert. Navy uses Brand Navy; purple and pink use darkened stock values (stock-purple, stock-pink) so white text holds AA; green uses Spine Green with navy text. Each stock sets its own soft text (navy: on-stock-soft; purple `#ead9f0`; pink `#fbe0ea`; green `#1c3d1a`) and its own accent (navy: Spine Green; purple `#c9e39f`; pink `#ffe3a3`; green: Brand Navy).

### Tertiary
- **The Four Spine Inks** (spine-purple, spine-pink, spine-teal, spine-green): appear together, in that order, as the 11px binding stripe atop the cover and back cover. Spine Green also serves as the navy stock's accent (ticket button, "Today", "Next" flags, door-sales line) and as the text-selection color.

### Neutral
- **Program Paper** (paper): inside pages, masthead, and the mobile page background.
- **Paper Shade** (paper-shade): scrollbar track.
- **Secondary Ink** (ink-soft): running heads, folios, captions, fine print, fact labels (7.4:1 on paper).
- **Hairline Grey** (rule): running-head underline, dot leaders, season dividers, poster frame.
- **Table Grey** (table): the surface the program rests on, desktop (900px+) only.
- **Stock White / Stock Soft** (on-stock, on-stock-soft): primary and secondary text on navy stock.
- **Stock Rule**: white at 28% (navy at 30% on green) for hairlines on card stock.

### Named Rules
**The Stock Carries the Color Rule.** Brand hue fills only card stock (covers, back cover). Inside pages are paper and navy; the only brand color that reaches them is selection and status marks.

**The Spine Order Rule.** The four inks always run purple, pink, teal, green in equal quarters, 11px tall, with a 3px paper gap below. Never reorder, gradient, or use one ink alone as a stripe.

**The Stock Contrast Rule.** Every stock defines its own text, soft text, accent, and rule values; a new stock is not added until all four pass AA against it.

## Typography

**Display Font:** Bodoni Moda Variable, optical-size axis on (with Bodoni 72, Didot, serif)
**Body Font:** Atkinson Hyperlegible Next 400/700 (with Atkinson Hyperlegible, system-ui, sans-serif)

**Character:** A high-contrast Didone gives the covers and page titles their concert-hall formality; Atkinson does every job a reader has to rely on, at large sizes, with lining figures.

### Hierarchy
- **Display** (600, step-title, 0.95): the concert title on the cover only, max 11ch. On desktop screens under 940px tall it drops to `clamp(2.8rem, 1.2rem + 3.6vw, 4.6rem)` to keep the action in the first view.
- **Headline** (600, step-3, 1.02): inside page titles ("This Season", "Sing with us").
- **Title** (600, step-2, 1.08): concert names in the season listing; the chorus name on the back cover.
- **Work** (italic 500, step-1, 1.25): repertoire titles in dot-leader listings and the "Program to be announced" placeholder, as a printed program sets works in italic.
- **Folio** (Bodoni, 1.75rem, oldstyle figures, ink-soft): page numbers.
- **Lede** (Atkinson 400, step-1, 1.45): the opening paragraph of an inside page.
- **Body** (Atkinson 400, step-0, 1.55): running text, max 52ch on inside pages.
- **Rule head** (Atkinson 700, step-0, +0.01em): section heads under a 2px navy rule; also button labels.
- **Label** (Atkinson, step--1): running heads, captions, fine print, nav, performance periods, flags.

Large fact lines on the cover (date, performance times) use Atkinson 700 at step-2 (step-1 on mobile and short desktops), tabular figures for times and prices.

### Named Rules
**The Two Faces Rule.** Bodoni sets names (concerts, pages, works, the chorus) and folios. Atkinson sets every fact, label, control, and paragraph. No third face.

**The Legibility Floor Rule.** No text below step--1 (18px minimum). Never uppercase-track labels; hierarchy comes from weight and size.

**The Didone Kerning Rule.** Bodoni W, V, and Y before a lowercase letter are tucked at -0.09em (applied automatically to every display title).

## Layout

The page is a stack of program objects. Desktop (900px+): each spread is a two-column grid, max 1480px, centered on the table with `clamp(1rem, 2vw, 2rem)` padding and `clamp(1.5rem, 3vw, 3rem)` between spreads; the front spread is at least one viewport tall (capped at 60rem). Left and right inside pages carry a 3.5rem navy gradient at the spine edge (7% and 9%) to read as a fold. When the screen is 800px+ tall, the cover's contents stay sticky while the facing page scrolls.

Below 900px the spreads collapse to one column with no table and no shadow; each inside page gets a 1px top hairline and a soft inset shade, the cover fills the first screen (up to 56rem), and cover buttons stretch to share the row.

Each page pads by page-pad. The running head sits atop with a hairline and space-5 below (space-4 on mobile, where only the section name shows); the folio sits at the foot, pushed down by auto margin. Vertical rhythm uses space-1 to space-5; ruled heads open with space-5 above. Fact tables are two columns (label, value) that collapse to one column under 520px. The back cover sets four columns at 1200px+ (1.35fr 1fr 1fr 1fr), otherwise auto-fit at 16.5rem minimum.

## Elevation & Depth

Depth is physical, not interface. Flat paper and stock throughout; the only shadows describe the program as an object on a table.

### Shadow Vocabulary
- **Program on the table** (`box-shadow: 0 1px 2px rgb(1 42 68 / 0.18), 0 18px 40px -18px rgb(1 42 68 / 0.45)`): spreads and back cover, desktop only.
- **Fold** (`linear-gradient` navy 7-9% to transparent over 3.5rem): the spine edge of each inside page, desktop.
- **Page edge** (`box-shadow: inset 0 10px 14px -12px rgb(1 42 68 / 0.25)`): top of each stacked inside page, mobile.

### Named Rules
**The Object Shadow Rule.** Shadows belong to the program, never to components. Buttons, images, and listings stay flat.

## Shapes

Square, printed geometry. Corners are effectively square (2px on buttons only); images are unrounded, posters framed by a 1px hairline. Lines do the structural work: a 1px hairline under running heads and between season entries, a 2px navy rule above section heads, 2px dotted leaders, 1px stock rules on covers. Photographs are set as plates at 3:2 with a caption below.

## Components

### Buttons
Printed ticket boxes: plain rectangles with an inset hairline that reads as a second printed border.
- **Shape:** near-square (rounded.ticket), 2px solid border, min height 3.25rem, padding 0.8rem 1.5rem, Atkinson 700 at step-0.
- **Ticket (primary on stock):** filled with the stock's accent, text in the stock color, inset rings of 3px accent then 1px stock. Hover widens the inner gap to 5px. One per cover.
- **Quiet (secondary on stock):** transparent, 2px border in the stock text color; hover tints with white at 10% (navy at 8% on green stock).
- **Ink (on paper):** navy fill, white text, inset 3px navy then 1px paper hairline; hover shifts to ink-pressed.
- **States:** 180ms color/shadow transition on the brand ease; press nudges down 1px; focus is a 3px ring offset 3px, navy on paper, the stock accent on stock. Transitions are removed under reduced motion.

### Navigation
Masthead on paper above the cover: logo left, tagline below, four links in Atkinson 700 at label size, 44px tall targets, no underline until hover (2px, 0.3em offset). Wraps on narrow screens; never collapses into a menu.

### Dot-Leader Listings (signature)
The program's own table. Each row: label left, value right, with a 2px dotted Hairline Grey leader filling the gap, max 40rem. Values are bold with tabular figures (prices); credits invert the weight (name bold, role regular); repertoire sets the work in Bodoni italic and the composer regular.

### Ruled Section Head
Atkinson 700 at body size under a 2px navy rule, space-5 above, space-2 below. On card stock the same head uses a 1px stock rule.

### Running Head and Folio
Every inside page opens with chorus name left and section name right at label size in Secondary Ink over a hairline, and closes with a centered Bodoni folio in oldstyle figures. Both are decorative to assistive tech.

### Cover
Card stock panel under the spine: display title, subtitle (kind in bold, description in stock soft), date as a large fact over a stock rule, performance times as a pair with their period, venue, price line, then actions. State-driven: on sale, at the door, sold out, cancelled, postponed, today (date replaced by "Today," in the accent), past performances struck through at 72% opacity, "Next" / "Now performing" flags in the accent.

### Motion
One authored moment: on desktop the front inside page opens from the spine (`perspective(2200px) rotateY(-16deg)` to flat, 1100ms, `cubic-bezier(0.16, 1, 0.3, 1)`, 150ms delay), suppressed under reduced motion.

## Do's and Don'ts

### Do:
- **Do** set every new surface as a program page: running head, Bodoni page title, ruled section heads, folio.
- **Do** set facts (times, prices, rehearsals, credits) as dot-leader or label/value tables, never as prose or images.
- **Do** keep brand color on card stock, the spine, and status marks; inside pages are paper and navy.
- **Do** give every new card stock its own text, soft text, accent, and rule values, checked to AA.
- **Do** keep touch targets at least 44px and body text at step-0.

### Don't:
- **Don't** set text over photographs or use photos as cover backgrounds; photos are captioned plates on paper.
- **Don't** use Bodoni for body, labels, buttons, or nav.
- **Don't** add shadows, rounding, or gradients to components; depth belongs to the program object.
- **Don't** add a second animation; the program opens once.
- **Don't** build card grids of value props or a host-credit footer.
