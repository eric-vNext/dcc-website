---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home page: the program you're handed at the door

Status: brief approved 2026-12-05 via /impeccable shape. No direction contract yet (written at build).

## Job and audience
- Visitor mode: Persuade. Primary visitor: local concertgoer, skews older, often on a phone, sometimes en route.
- Job: in one look know what the next concert is, when, where, and get a ticket.

## Outcome and proof
- Primary action: working Eventbrite ticket button for the next concert, in the first viewport.
- Success: date, times, venue address and ticket button visible at 375px without scrolling.
- Proof: real concert titles, venues, posters, repertoire, "since 1969". Nothing invented.

## Selected direction (user-pinned: Concert Program)
- The home page IS the printed concert program, one object. Cover = next concert. Inside pages = This Season, About the Chorus (Sing with us), Friends of the Chorus (Support).
- Cover: per-concert colored card stock drawn from the brand palette (teal, green, pink, purple, navy); title, dates/times, venue with map link, ticket button; masthead with logo + tagline.
- Inside: program typesetting on paper: running headers ("Delaware Community Chorus · 57th Season"), repertoire with dot leaders, program-style guest credits. All text on solid paper.
- Anti-default: not cream + italic serif. Take range from real programs (colored covers, deep ink, ruled credit pages, large type). Avoid the training-default face list.
- Signature motion: one restrained cover-to-inside page turn; disabled under prefers-reduced-motion.

## Scope
- Production Astro home page + concert content collection.
- Sections in order: cover, This Season (both showcase concerts), Sing with us (Mon 7–9pm, Asbury UMC, by audition), Support (PayPal NNK2GCS6YP8JG + Constant Contact signup), footer.
- Not on Home: heritage/poster archive (own page); tagline stays in masthead.
- Anti-goals: three equal cards, text over hero photo, host credits, facts only inside poster images.

## Cover states
- On sale → "Get tickets".
- Concert day → "Today" + times, emphasized; between same-day shows → next show time.
- Online sales ended → "Tickets at the door" (door sales are standard; doorSales defaults true). "Sold out" only if a concert sets it.
- Price line on the cover, from concert data: Adults $20 · Students $5 (at the door or from a chorus member) · Under 5 free. "Buy from any chorus member" is a real channel worth one line.
- Cancelled/changed → program-style notice.
- Off-season, nothing announced → Join the chorus: auditions for the next season, rehearsals begin Labor Day.
- 1 or 2 performances; venue/time TBA; poster always has full text alt.

## Layout and data
- Mobile: cover fills first viewport, ticket action in thumb reach.
- Desktop: cover beside the first inside page, like an opened program; This Season starts in first viewport.
- Concert fields: title, performances (date+time)[], venue {name, address, mapUrl}, eventbriteId, poster + alt, coverColor, repertoire highlights, guests, prices {adult, student, childFreeUnder}, doorSales (default true), status override.
- Nav: Concerts · Sing with us · Support · About; legacy routes redirect.

## Constraints and open decisions
- WCAG 2.2 AA; body ≥18px; tap targets ≥44px; static, host-agnostic.
- Resolved 2026-12-05: prices ($20 adult, $5 student at door/member only, under 5 free), door + member sales standard, YouTube = UC27MZhAUAzi5qXkjKlJp9Dw.
- Open: hosting; per-concert cover colors (decided in design).
- Build path: code-led (no image generation confirmed this session).

## Direction contract

THESIS: The home page is the concert program a patron is handed at the door, one object: a colored card-stock cover announcing the next concert, inside pages typeset like a program, a back cover carrying the chorus's particulars. It refuses the nonprofit template (hero photo with overlaid text, three value-prop cards, host-credit footer).

OWN-WORLD: Cover and back cover in per-concert card stock (winter: brand navy #012a44, the poster's ground) bound by the brand's four-color stripe (purple, pink, teal, green) as the program's spine. Inside pages are bright uncoated white paper with navy ink; brand colors appear only as rules, the spine, and status marks. Display: Bodoni Moda (concert titles, page heads, ≥28px only). Text and UI: Atkinson Hyperlegible Next (chosen for low-vision legibility; audience skews older). Repertoire and listings with dot leaders; credits ruled like a program's personnel page; running head and folio per page. Buttons are plain rectangles of stock color with a hairline inner rule, like a printed ticket box.

STORY: The visitor sees what is on, when, where, what it costs, and how to get in, believes this is a long-running, well-run local institution, and buys a ticket or heads to the door. Singers find "About the Chorus" on the next page; supporters find "Friends of the Chorus".

FIRST VIEWPORT: Desktop: an opened program spread across the viewport. Left page: the navy cover, logo masthead with nav, concert title huge in Bodoni, "A Christmas Concert" line, date, the two performance times as a pair, venue + address, price line, primary action (Get tickets / Get directions on concert day). Right page: "This Season" listing begins. Mobile: the cover fills the first screen with the action within thumb reach.

FORM: Concert Program, user-pinned direction (chosen in the critique round). concept-seed was deliberately not run: a user-pinned direction beats the roll, so there is no seed reference. seed: none (pinned direction, roll not run)

NAV NOTE: nav reads Concerts · Sing with us · Support · Contact. "About" from the brief is replaced by Contact because no About page exists yet; About the Chorus content lives on the Sing with us page. Revisit when the About route is built.
MOBILE NAV NOTE: nav labels drop to 17px below 420px wide so all four stay on one row; targets stay 44px tall.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
