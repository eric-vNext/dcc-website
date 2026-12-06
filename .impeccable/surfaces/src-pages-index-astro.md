---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Homepage: Concept C, Community & Acoustic Resonance

Status: approved design implemented 2026-12-05 from design-handoff/ (spec, desktop and mobile reference exports). Replaces the concert-program booklet (retired to src/_retired/concert-program/).

## Job and audience
- Persuade surface. Every visitor gets one clear next step: hear a concert (teal), sing (purple), help (green).
- Concertgoers, prospective singers (adults, by audition), donors. Phones are first-class.

## Structure (spec order)
Color stripe and header (Tickets/Get notified button; 44px disclosure menu on phones) → hero with H1, Literata story and three path rows, photo collage → ink next-concert bar (per-performance ticket buttons, or "Date announced in January" + Get notified) → five-step season timeline (vertical on phones) → Join the chorus with audition form → community section → Give with amount picker → footer with newsletter. Sticky ink ticket bar on phones.

## Direction contract
THESIS: The chorus as neighbors, not an institution: warm paper, real people in photos, and three color-coded paths so nobody has to hunt for their next step. Refuses the formal arts-org template.
OWN-WORLD: Paper #FFFDF8, ink #13262F bands, Figtree 800 headlines and UI, Literata for story paragraphs only; path colors teal/purple/green with deep variants for text and tints for grounds; 10/14/20px radii; the four-color logo stripe is the only ornament.
STORY: Visitors see the chorus as people, pick hear/sing/help, and act within a scroll: buy tickets, request an audition, or give.
FIRST VIEWPORT: Desktop: header, H1 "Every Monday night, Delaware sings.", story paragraph, three path rows left; two-photo collage right. Phone: stripe, header with logo and menu button, hero photo, 36px H1, one-line story, three path rows, sticky ticket bar.
FORM: the user's approved design (Concept C, exported from the design canvas). The direction was decided by the user before this build, so no concept roll applies and none was run; there is deliberately no seed reference. seed: none (user-approved design; disclosed, not unavailable)
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Intentional differences from the reference
- Small uppercase labels above headings kept because the approved design uses them (the detector flags them).
- Text inputs use a darker 3:1 border (#8A8173) for WCAG 1.4.11; chips keep #CFC7BA.
- Mobile hero shows the photo caption. Photo credits are off site-wide by request (Dec 2026).
- Gift button reads "Give on PayPal" (hosted PayPal buttons take no preset amount); the chosen amount shows as guidance.
- Concert bar carries the ticket-sales note on its own line under the row.
- One ticket button per performance (user's brief), stacked at the right end of the concert bar; the comp shows a single "Get tickets" button. Both 2026 performances share one Eventbrite event, so both buttons open the same page until performances get separate ids.
- Path-row slide/shadow hover only on devices with a fine pointer (comp shows color only; avoids sticky hover on touch).

## Changes after the AI-tell critique (2026-12-06, user-approved: rewrite copy, add heritage section, all six fixes)
- Copy from the Concept C mockup rewritten to plain facts; mission is the board-adopted statement (2023 grant presentation, Fundraising folder), stored in site.mission.
- Uppercase labels above the Join, Give and concert-bar headings removed; the concert heading reads "Next concert: <title>". Timeline step labels stay.
- New "seasons of singing" section (#history) between Community and Give: dated chronicle from src/data/history.ts plus community performances and a YouTube link.
- Between seasons: the phone ticket bar shows only when tickets are on sale; the concert bar links the last performed concert to YouTube.
- Path rows: SVG arrow instead of a text glyph; hover underlines the action and nudges the arrow, no shadow. Tabular numerals only on amount chips and chronicle years.
- Heritage section carries four archive photos from the chorus Facebook page (2010, 2013, 2014, 2015) in a wide/tall/small board layout; the 2015 photo is cropped to exclude an audience child.
- Youth Chorale appears as history only (2023 milestone and one concert photo with its No Filter watermark intact), at the user's request; 2011 caroling photo added.
