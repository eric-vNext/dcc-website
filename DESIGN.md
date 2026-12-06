---
name: Delaware Community Chorus
description: Neighbors making music together since 1969; warm paper, real people, and three color-coded paths to hear, sing, or help.
colors:
  teal-deep: "#1f6e80"
  teal: "#3197ad"
  tint-hear: "#e7f3f5"
  purple-deep: "#6e2f84"
  purple: "#844198"
  tint-sing: "#f1eaf4"
  pink: "#ce306c"
  green-deep: "#4c6e1d"
  green: "#8bbf42"
  tint-help: "#f0f6e6"
  paper: "#fffdf8"
  white: "#ffffff"
  ink: "#13262f"
  text: "#22303a"
  text-soft: "#44525c"
  text-muted: "#5b6770"
  rule: "#ddd6cb"
  field-border: "#cfc7ba"
  field-border-strong: "#8a8173"
  on-dark-soft: "#c9d7dd"
typography:
  display:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.35rem + 3.9vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline-lg:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.3rem + 2.9vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 1.35rem + 2.3vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
  story:
    fontFamily: "Literata Variable, Literata, Georgia, serif"
    fontSize: "clamp(1rem, 0.85rem + 0.62vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
  story-sm:
    fontFamily: "Literata Variable, Literata, Georgia, serif"
    fontSize: "clamp(1.0625rem, 0.98rem + 0.35vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.6
  label:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.12em"
  caption:
    fontFamily: "Figtree Variable, Figtree, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  control: "10px"
  row: "14px"
  card: "20px"
  pill: "999px"
spacing:
  gutter: "32px"
  gutter-phone: "18px"
  section-y: "88px"
  section-y-phone: "56px"
  card-padding: "32px"
  column-gap: "56px"
  content-max: "1240px"
components:
  button-teal:
    backgroundColor: "{colors.teal-deep}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1.25rem"
    height: "44px"
  button-teal-hover:
    backgroundColor: "#185a69"
    textColor: "{colors.white}"
  button-green:
    backgroundColor: "{colors.green}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "16px 28px"
    height: "44px"
  button-green-hover:
    backgroundColor: "#9fd156"
    textColor: "{colors.ink}"
  button-purple:
    backgroundColor: "{colors.purple-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "16px"
    height: "44px"
  button-purple-hover:
    backgroundColor: "#5a2570"
    textColor: "{colors.white}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "17px"
    height: "44px"
  button-ink-hover:
    backgroundColor: "#22404e"
    textColor: "{colors.white}"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "0.55rem 1rem"
    height: "44px"
  chip-selected-sing:
    backgroundColor: "{colors.purple-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
  chip-selected-help:
    backgroundColor: "{colors.green-deep}"
    textColor: "{colors.white}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
    height: "48px"
  path-row-hear:
    backgroundColor: "{colors.tint-hear}"
    textColor: "{colors.ink}"
    rounded: "{rounded.row}"
    padding: "18px 22px"
  path-row-sing:
    backgroundColor: "{colors.tint-sing}"
    textColor: "{colors.ink}"
    rounded: "{rounded.row}"
    padding: "18px 22px"
  path-row-help:
    backgroundColor: "{colors.tint-help}"
    textColor: "{colors.ink}"
    rounded: "{rounded.row}"
    padding: "18px 22px"
  form-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  concert-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    padding: "36px 32px"
---

# Design System: Delaware Community Chorus

## Overview

**Creative North Star: "Neighbors, Not an Institution"**

The site reads like a warm, well-printed community notice rather than an arts-organization template. Pages sit on warm paper, headlines are heavy and plain-spoken, and the chorus appears as real people in documentary photographs. Story paragraphs switch to a bookish serif so the voice sounds like a neighbor talking; everything functional (navigation, buttons, facts, forms) stays in one friendly sans.

Wayfinding is the organizing idea. Every visitor has three possible next steps, and each owns a color that is used the same way everywhere: Hear is teal, Sing is purple, Help is green. A path's deep shade carries its text and selected states; its pale tint carries its grounds. Dark ink bands are reserved for concert facts, so the thing most visitors came for is always the heaviest block on the page. Density is generous: large body text, wide section spacing, 44px minimum targets throughout, because the audience skews older and phones are first-class.

Ornament is almost absent. The single decorative device is a thin four-color stripe drawn from the four figures in the logo. Depth is flat paper; shadows appear only on things that float.

**Key Characteristics:**
- Warm paper ground, ink headlines in Figtree 800 with tight negative tracking.
- Literata for story paragraphs only; Figtree for everything else.
- Three path colors (teal, purple, green), each with a deep text shade and a pale ground tint.
- Ink bands for concert information; green ticket buttons live on ink.
- Rounded but not soft: 10px controls, 14px rows, 20px photos and cards.
- The four-color logo stripe is the only ornament.

## Colors

A warm-paper neutral base with three wayfinding accents from the brand book, each split into a raw brand hue, a deep text-safe shade, and a pale ground tint.

### Primary
- **Harbor Teal** (teal-deep): the Hear path and the site's default interactive color. Links, the header Tickets button, newsletter Sign up, fact-row labels in the community section, the focus ring, and form accent color. Passes AA on paper.
- **Logo Teal** (teal): brand hue; stripe segment and timeline dot only. Never text.
- **Hear Tint** (tint-hear): ground for the Hear path row; also the phone menu button and menu-item hover.

### Secondary
- **Choir Robe Purple** (purple-deep): the Sing path. Path action text, the Join section label, the selected voice-part chip, the audition submit button, and link hover color.
- **Logo Purple** (purple): brand primary hue; stripe segment and timeline dot only.
- **Sing Tint** (tint-sing): Sing path row and the full Join section band; text selection highlight.
- **Logo Pink** (pink): stripe segment and the December timeline dot only. It has no path and carries no text or controls.

### Tertiary
- **Hedgerow Green** (green-deep): the Help path. Path action text, the Give section label, the selected gift-amount chip, giving-level range text.
- **Logo Green** (green): fill for ticket and Get notified buttons on ink bands, the concert-bar label on ink, the focus ring on dark surfaces, stripe and timeline dot.
- **Help Tint** (tint-help): Help path row, the full Give section band, and the giving-level box inside the gift card.

### Neutral
- **Warm Paper** (paper): page background everywhere; also the 8px frame around the overlapping hero photo.
- **Card White** (white): form and gift cards, chips, inputs, the phone menu panel; text on ink and on deep fills.
- **Night Ink** (ink): headlines, path-row labels, dark bands (next-concert bar, phone ticket bar), the timeline rule, the primary Give button, text on green buttons.
- **Body Slate** (text): body copy and field labels.
- **Story Slate** (text-soft): Literata story paragraphs, timeline descriptions, footer text.
- **Caption Slate** (text-muted): photo captions, fine print, the "What brings you here?" prompt, timeline months, input placeholders.
- **Linen Rule** (rule): 1px dividers (community fact rows, footer meta rule, phone menu border).
- **Chip Edge** (field-border): 2px border on unselected chips and no-JS radio pills.
- **Field Edge** (field-border-strong): 1.5px border on text inputs and textareas; gives the 3:1 boundary WCAG 1.4.11 requires.
- **Mist on Ink** (on-dark-soft): secondary text on ink (concert subtitle, times, addresses, ticket-bar detail).

### Named Rules
**The Three Paths Rule.** Hear is teal, Sing is purple, Help is green, on every surface. A path's deep shade carries its text, labels, and selected state; its tint carries its ground. Never borrow another path's color for a path's action.

**The Deep-for-Text Rule.** The raw brand hues (teal, purple, pink, green) never carry text on paper. Text and selected fills on light grounds use the deep shades; raw green appears as a fill or label only on ink.

**The Field Edge Rule.** Text inputs take the strong 3:1 field edge; chips keep the lighter chip edge because their 2px border and bold label already mark them as controls.

## Typography

**Display Font:** Figtree Variable (with Figtree, system-ui, sans-serif), self-hosted, weight axis 400 to 800
**Body Font:** Figtree Variable, same stack
**Story Font:** Literata Variable (with Literata, Georgia, serif), self-hosted with optical sizing, roman and italic

**Character:** A sturdy, friendly geometric sans stands in for the brand face Gibson and does all the work of headlines and interface; a warm, bookish serif speaks only when the chorus tells its story.

### Hierarchy
- **Display** (800, 36px to 68px fluid, 1.02; 1.05 and -0.02em on phones): the single hero headline.
- **Headline Large** (800, about 32px to 52px fluid, 1.05): headings of the full-bleed path sections (Join, Give).
- **Headline** (800, about 30px to 44px fluid, 1.08 to 1.1): headings of paper sections (season timeline, community).
- **Title** (800, 20px, 1.25): timeline step titles. Path-row labels sit just below at 700, 18px (17px on phones).
- **Story** (Literata 400, 16px to 22px fluid, 1.5, max 40ch): the hero story paragraph. **Story Small** (17px to 19px) is the lede under section headings. Italic Literata is used for the concert subtitle on ink.
- **Body** (400, 17px, 1.6): running text, facts, input text.
- **Small** (600, 15px): field labels, nav links, footer text, notes.
- **Label** (700, 13px, 0.12em, uppercase): section labels above path-section headings and the concert bar; timeline months use the same style at 0.1em.
- **Caption** (400, 13px, 1.45, text-muted): photo captions, fine print under forms.

### Named Rules
**The Story Voice Rule.** Literata appears only in story paragraphs: the hero story, section ledes, and the concert subtitle. Never in headings, buttons, labels, facts, or forms.

**The Heavy Headline Rule.** Every h1 and h2 is Figtree 800 in ink (white on ink bands), balanced, with negative tracking between -0.01em and -0.025em. No light or regular-weight headlines.

**The Path Label Rule.** The small uppercase label (13px, 700, 0.12em) names a path section or the concert bar and takes that section's deep path color (logo green on ink). It sits only where the approved design places it: Next concert, Join the chorus, Give, and the timeline months in text-muted. Sections without one in the approved design (hero, community, season) do not get one.

## Layout

A single centered column of content capped at 1240px with 32px side gutters (18px at 720px and below). Sections stack vertically with 88px of vertical padding (56px on phones). Full-bleed color bands (tint-sing for Join, tint-help for Give, ink for the concert bar) run edge to edge while their content stays in the 1240px column.

Two-column sections use asymmetric grids of roughly 1fr to 1.05 to 1.4fr with 48px to 56px gaps: copy left, form card or photo right. Everything collapses to one column at 860px; the hero photo moves above the headline, the header nav becomes a disclosure menu behind a 44px button, the five-step timeline turns vertical along a left rule, and a sticky ink ticket bar pins to the bottom of the viewport (the footer reserves room for it). Long and short copy variants swap at 860px so the three path rows stay on a phone's first screen.

Internal rhythm is 8px-based in practice: 8 to 10px between chips and path rows, 16px between form fields, 32px card padding (22px by 18px on phones).

## Elevation & Depth

Flat paper. Cards, sections, and photos have no shadow at rest; depth comes from tonal grounds (white cards on tinted bands, ink bands on paper) and from the hero collage's overlap, where the smaller photo is framed by an 8px paper border. Shadows are soft, ink-tinted, and negative-spread, and appear only on elements that float above the page or respond to a fine pointer.

### Shadow Vocabulary
- **Path lift** (`box-shadow: 0 6px 16px -10px rgb(19 38 47 / 0.35)`): hover on path rows, fine pointers only, paired with a 3px rightward slide.
- **Floating panel** (`box-shadow: 0 12px 28px -12px rgb(19 38 47 / 0.35)`): the phone disclosure menu.
- **Sticky bar** (`box-shadow: 0 -8px 24px -12px rgb(19 38 47 / 0.5)`): the phone ticket bar, cast upward.

### Named Rules
**The Flat Paper Rule.** Surfaces are flat at rest. A shadow means the element floats (menu, sticky bar) or is answering a precise pointer (path rows). Never put a shadow on a card, photo, or section.

## Shapes

Three radii, scaled to the size of the thing: 10px for controls (buttons, inputs, chips, the menu button, menu items), 14px for path rows and the menu panel, 20px for photos and form cards. Voice-part chips and radio pills are fully rounded. Timeline dots are 14px circles on a 3px ink rule. Borders are thin and warm (1px rule dividers, 1.5px field edges, 2px chip edges); there are no outlined cards.

### Named Rules
**The One Ornament Rule.** The four-color stripe (purple, pink, teal, green in equal segments, 6px tall, 5px on phones) above the header is the only decorative device. No background patterns, flourishes, icons-as-decoration, or extra color bars.

## Components

### Buttons
Solid, bold, and unambiguous: every button is a filled block with no outline variant.
- **Shape:** gently rounded (10px), minimum 44px tall, 700 weight (800 on green, ink, and purple), tabular numerals.
- **Teal (default):** teal-deep with white text. Header Tickets, newsletter Sign up.
- **Green (on ink only):** logo green with ink text. Ticket and Get notified buttons in the concert bar and phone ticket bar; grows to 16px by 28px padding in the bar.
- **Purple (Sing):** purple-deep with white text; the full-width audition submit.
- **Ink (Help):** ink with white text; the full-width Give on PayPal button in the gift card.
- **Hover / Focus / Active:** each fill steps to a hand-picked darker shade (lighter for green) over 160ms; pressing nudges down 1px; focus is a 3px teal-deep outline offset 3px (logo green on ink).

### Chips
- **Style:** white with 2px chip-edge border, 10px radius (fully round for voice parts), 700 weight, 44px tall, tabular numerals.
- **State:** toggle buttons using aria-pressed; hover darkens the border to text-muted; selected fills with the section's deep path color (purple-deep for voice part, green-deep for gift amount) with white text. Without JavaScript, voice parts fall back to native radio pills with the same edge.

### Cards / Containers
- **Corner Style:** 20px.
- **Background:** white, set on a tinted path band.
- **Shadow Strategy:** none (see The Flat Paper Rule).
- **Border:** none.
- **Internal Padding:** 32px (22px by 18px on phones). Fine print centered at the foot in caption style.

### Inputs / Fields
- **Style:** white, 1.5px field-edge border, 10px radius, 12px by 14px padding, 48px minimum height, 17px regular text; label above in 600 weight 15px with 6px gap; hints in text-muted.
- **Focus:** the global 3px teal-deep ring, pulled in to a 1px offset.
- **Error / Disabled:** form status lines appear below in the section's deep color, 600 weight.

### Navigation
- **Desktop:** four text links (600, 15px, body slate) at 44px target height plus the teal Tickets button; hover turns links purple-deep with a 2px underline.
- **Phones (860px and below):** logo shrinks to 34px; a 44px tint-hear menu button with a three-bar icon morphs to an X and inverts to ink when open. The panel is white, 14px radius, rule border, floating-panel shadow, with 48px rows that tint teal on hover. Without JavaScript the links stay visible in a wrapped row.

### Path Rows (signature)
The hero's three full-width rows (Hear, Sing, Help), each a link on its path tint with an ink label at 700 and a right-aligned contextual action in the path's deep color followed by an arrow. 14px radius, 18px by 22px padding (14px by 16px and 12px radius on phones), 10px apart under a small text-muted prompt.

### Concert Bar (signature)
A full-bleed ink band carrying the next concert: green label, white headline, italic Literata subtitle in mist, then date, venue and price columns in bold white over mist secondary lines, and one green ticket button per performance stacked at the right. A note sits on its own line under a faint mist rule. On phones the columns stack and buttons share a row; a matching sticky ink bar repeats title, date and a green Tickets button.

### Photo Figures
Documentary photos at 20px radius (16px on phones), always with a caption-style line giving the date and place. Text never sits on a photo.

## Do's and Don'ts

### Do:
- **Do** put every page on warm paper (paper) and set headlines in Figtree 800 ink.
- **Do** color-code by path everywhere: teal for Hear, purple for Sing, green for Help, deep shade for text and selected states, tint for grounds.
- **Do** keep raw logo green for buttons and labels on ink; use green-deep on light grounds.
- **Do** keep interactive targets at 44px minimum (48px for inputs and phone menu rows).
- **Do** use the strong field edge on text inputs and the lighter chip edge on chips.
- **Do** caption every photo with its date and place. Photo credits are off by request; `site.photoCredit` turns them back on.
- **Do** use the official horizontal logo on light backgrounds only.

### Don't:
- **Don't** set Literata on headings, buttons, labels, or forms; it is for story paragraphs only.
- **Don't** put text on photos, or set text in the raw brand hues on light grounds; the one raw-hue fill that carries text is logo green with ink text, on ink bands.
- **Don't** add ornament beyond the four-color logo stripe.
- **Don't** shadow cards, photos, or sections; shadows are for floating elements and fine-pointer hover only.
- **Don't** add uppercase section labels beyond the placements in the approved design.
- **Don't** use pink for a path, a control, or text.
