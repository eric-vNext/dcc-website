# Concept C: Community & Acoustic Resonance, design spec

The source of truth is `concept-c-desktop.html` and `concept-c-mobile.html` in this folder. Open them in a browser. They are static exports of the approved design canvas: interactive states are frozen at their defaults, and the inline styles show the exact values. This file collects those values so you don't have to dig them out of the markup.

Live canvas (viewable by the owner): https://claude.ai/artifact/4w6FMjcoGbohSqAawFdwzy

## Personality
Warm, neighborly and story-led. The chorus is shown as people (rehearsing, laughing, gathered before a concert) more than as a formal institution. Every visitor gets one clear next step: hear a concert, sing, or help.

## Color tokens
Brand colors (DCC brand book):
| Token | Hex | Use |
|---|---|---|
| purple | #844198 | Brand primary; color stripe and timeline dot |
| navy | #012A44 | Brand secondary (C uses the deeper ink below for text and bands) |
| pink | #CE306C | Color stripe, timeline dot |
| teal | #3197AD | Color stripe, timeline dot |
| green | #8BBF42 | Color stripe, timeline dot, ticket button on dark bands |

Concept C working palette:
| Token | Hex | Use |
|---|---|---|
| paper | #FFFDF8 | Page background |
| ink | #13262F | Headlines, dark bands (next-concert bar, mobile ticket bar) |
| text | #22303A | Body text |
| text-soft | #44525C | Story paragraphs |
| text-muted | #5B6770 | Labels, captions |
| rule | #DDD6CB | Dividers |
| field-border | #CFC7BA | Inputs and unselected chips |
| on-dark-soft | #C9D7DD | Secondary text on ink |
| teal-deep | #1F6E80 | Links, Tickets button in the header, accent labels (AA on paper) |
| purple-deep | #6E2F84 | "Sing" path: labels, selected voice part, audition submit |
| green-deep | #4C6E1D | "Help" path: labels, selected gift amount |
| tint-hear | #E7F3F5 | "Hear a concert" path background |
| tint-sing | #F1EAF4 | "Sing" path background and Join section |
| tint-help | #F0F6E6 | "Help" path background and Give section |

Each path has its own color, used the same way throughout the page: Hear = teal, Sing = purple, Help = green.

## Type
- **Figtree** (400 to 800): UI, navigation and headlines. A free stand-in for the brand typeface, Gibson; if the chorus gets a Gibson web license, swap it in.
- **Literata** (400 and italic): longer story paragraphs only, for a warm, human voice.
- Self-host both with @fontsource (as the repo already does for its current fonts) and drop the Google Fonts links used in the reference export.
- Desktop sizes in the reference: H1 68/1.02, weight 800, tracking -0.025em. H2 44 to 52, weight 800. Story text 19 to 22 Literata. Body 17/1.6. Eyebrow labels 13, weight 700, tracking 0.12em, uppercase. Scale these fluidly with clamp() for phones; the mobile H1 is 36px.

## Shape and spacing
- Radii: 10px (buttons, inputs, chips), 14px (path rows), 20px (photos, form cards).
- Content max-width 1240px, side padding 32px (18px on phones).
- Section vertical padding 88px on desktop.
- A four-color stripe (purple, pink, teal, green; 6px tall) sits above the header. It's the only decorative device, taken from the four figures in the logo.

## Page structure (homepage, top to bottom)
1. **Color stripe and header:** horizontal logo (48px tall); nav: Concerts, Join the chorus, Our story, Give; "Tickets" button in teal-deep.
2. **Hero:** H1 "Every Monday night, Delaware sings." plus a Literata story paragraph. Under "What brings you here?" are three full-width path rows (Hear, Sing, Help), each with its own tint and a right-aligned contextual action. On the right is a two-photo collage (pre-concert talk, backstage candid) with a caption and photo credit.
3. **Next-concert bar (ink band):** title and subtitle, date and times, venue, prices, and a green "Get tickets" button. When no concert is on sale, it shows the next concert as "Date announced in January" with a "Get notified" action.
4. **A season with the chorus:** a five-step timeline (September first rehearsal, December Holiday concert, January new voices join, April or May Spring concert, Memorial Day summer break) with colored dots on a 3px ink rule. It becomes a vertical list on phones.
5. **Join the chorus (tint-sing):** invitation copy and rehearsal facts on the left; an audition request form card on the right (name, email, voice-part chips Soprano/Alto/Tenor/Bass/Not sure, optional note, purple submit, and the line "Sent straight to director@delawarechorus.com").
6. **Our story / community:** large sanctuary photo with the copy "The audience is our neighbors." and three fact rows: Since 1969, Twice a year, and Led by (the leadership names).
7. **Give (tint-help):** copy, 501(c)(3) line, check/Kroger/sponsor options on the left. On the right, a gift card: five amount chips ($50, $100, $250, $500, $1,000), a line showing the program recognition level for the chosen amount, and a "Give $X" button.
8. **Footer:** logo, tagline, newsletter signup, venue, P.O. box, email, social links and photo credit.

## Mobile (390px)
The first screen shows: stripe, header with logo and a 44px menu button, the hero photo, a 36px H1, a one-line story sentence, and the three path rows. A **sticky bottom bar** (ink) stays visible while scrolling and shows the next concert's title, date and "from $5" with a green "Tickets" button. When nothing is on sale, it switches to "Get notified".

## Giving levels (as printed in the concert program)
| Level | Range | Picker amount |
|---|---|---|
| Friend | $1 to $99 | $50 |
| Contributor | $100 to $249 | $100 (default) |
| Benefactor | $250 to $499 | $250 |
| Silver Benefactor | $500 to $999 | $500 |
| Gold Benefactor | $1,000 and above | $1,000 |
These ranges are assumed until the board confirms them.

## Photos
All in `assets/`, from the May 2023 spring concert by **No Filter Photography** (credit them wherever photos appear). The originals are in the chorus's Google Drive. Don't use photos that feature Youth Chorale members.
- preconcert-talk.jpg: hero, large
- backstage-candid.jpg: hero, small overlap
- sanctuary-overhead.jpg: community section
- chorus-singing.jpg, soloist.jpg, group-staircase.jpg: spares for interior pages
