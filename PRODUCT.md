# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: Astro (static output). Concerts live as one Markdown file each in a content collection with an explicit status (on-sale, announced, tba, performed) that drives the hero path, next-concert bar and mobile ticket bar; site settings, giving levels, leadership and the season timeline live in src/data/. No event is ever hidden or shown by editing page HTML. Chosen because the maintainer is comfortable editing files and redeploying, and a static build is host-agnostic.

Hosting: undecided (current site is WordPress + BoldGrid on DreamHost; DEPLOY.md covers DreamHost and Cloudflare Pages). Build must stay host-agnostic until decided.

## Users

**Three equal paths (Concept C): hear a concert, sing, help.** Concertgoers remain the largest group: Local Central Ohio audience, skewing older, many of them returning ticket buyers. Their job: find out what the next concert is, when and where it is, how much it costs, and get a ticket, often on a phone on the way or the week before. Legibility and certainty (date, time, address, "can I pay at the door?") matter more than anything else.

**Also served on the homepage:**
- Prospective singers (adults, by audition), looking for rehearsal details and how to audition; auditions are held at the start of each semester (September and January).
- Donors and supporters.

**Maintainer:** the site owner, comfortable with code; edits content files and redeploys. No non-technical CMS required.

## Product Purpose

The public home of the Delaware Community Chorus, a 501(c)(3) volunteer choir in Delaware, Ohio. Success means: every visitor can see the next concert and reach tickets within one screen; the site never shows stale or contradictory information; singers can find how to join; supporters can donate.

## Positioning

Emphasize, in this order of truth (all confirmed):
1. **Heritage since 1969**: 57 seasons in the Delaware community, with a poster archive going back to 2009.
2. **Notable guest artists**: e.g. Elisabeth von Trapp (2017, and again April 2026), Jon Powers (2019).
3. **Two showcase concerts a year**: a December concert of seasonal/sacred and classical music, and a spring concert (usually early May) of mixed classical, popular and featured repertoire.


## Operating Context

- Rehearsals: Monday evenings 7–9 p.m., Asbury United Methodist Church, 55 W Lincoln Ave, Delaware, OH. Season runs roughly Labor Day to Memorial Day, with a holiday break and January restart for the spring concert.
- Membership is by audition, arranged through the Artistic Director, at the start of each semester (September and January).
- Concerts happen at local churches (e.g. Asbury UMC, Holy Trinity Lutheran); some concerts run two performances in a day.
- Concerts have been recorded and streamed to YouTube since the pandemic.

## Capabilities and Constraints

Must carry over:
- **Tickets:** Eventbrite for all concerts (standardized; tithe.ly retired). Each concert stores its Eventbrite event.
- **Donations:** PayPal hosted donate button `NNK2GCS6YP8JG`; mail donations to PO Box 116, Delaware, OH 43015.
- **Newsletter:** Constant Contact signup (currently first name, last name, email via WPForms; consent text names Constant Contact).
- **Social/media:** Facebook (facebook.com/DelawareCommunityChorus) and YouTube, official channel `https://www.youtube.com/channel/UC27MZhAUAzi5qXkjKlJp9Dw` (concert recordings). The other channel linked on the old Performances page (`UCn1MFxS1hczNJl90blwCaTQ`) is not used.
- **Tickets (typical, set per concert):** adults $20; students $5 (from any chorus member or at the door only, not online); children under 5 free. Tickets are sold online (Eventbrite), by any chorus member, and at the door. So door sales are the standard fallback when online sales end.
- **Current URLs:** `/`, `/about-us/`, `/performances/`, `/donate/`, `/contact-us/` must keep resolving (redirect if routes change). `/attribution/` can be retired.

Kept: Kroger Community Rewards, organization number NF831 (restored with Concept C).

Dropped:
- The Delaware Youth Chorale as a current program: it was a two-year experiment (formed 2023) and is no longer active. It appears only as history in the heritage section (one milestone, one concert photo); no recruiting, rehearsal rows or links.
- tithe.ly ticketing.
- Hosting/platform credits in the footer.

Contacts (official going forward): `director@delawarechorus.com` (Artistic Director, auditions) and `questions@delawarechorus.com` (general). Do not publish the director's personal address.

Open decisions:
- Hosting / deploy target.
- EIN (render the EIN sentence only once set in src/data/site.ts).
- Giving-level ranges (Friend $1 to $99 through Gold Benefactor $1,000 and above) are assumed until the board confirms them.
- Audition form endpoint (PUBLIC_FORM_ENDPOINT); until set, the form opens an email to director@.
- Constant Contact sign-up link; until set, newsletter signup opens an email to questions@.

## Brand Commitments

- Approved visual design: "Concept C: Community & Acoustic Resonance" (design-handoff/concept-c-spec.md). Figtree (stand-in for the brand face Gibson) and Literata; brand colors purple #844198, navy #012A44, pink #CE306C, teal #3197AD, green #8BBF42. Official horizontal logo on light backgrounds only.
- Photo credits are not shown on the site (decided Dec 2026); site.photoCredit can turn them back on.
- No em dashes in visible copy.
- 60th anniversary falls in 2029.

- Name: Delaware Community Chorus (not "the Delaware Chorus").
- Tagline in use: "Sharing the gift of song to Central Ohio since 1969."
- Existing logo (`cropped-DCC-Logo.png` on the current site) is an asset; whether it is kept as-is is a later visual decision.
- Equal-opportunity statement is kept verbatim.

## Evidence on Hand

Real, usable:
- Mission (board-adopted, 2023 grant presentation): "We sing to stir emotion, advance the arts, and make quality music accessible to all in our community."
- Community performances (same source): Christmas tree lighting and downtown caroling, Willow Brook, Grady Memorial Hospital hospice remembrance, Lessons & Carols with the OWU choral society, Central Ohio Symphony July Fourth concert (2019).
- Concert photography from 2022–2023 performances (on current site: Home1.jpeg, DCC-May-2023-Concert-*.jpg).
- Poster art for past concerts, 2009–2022 (21 files in the Photo Gallery plugin), plus the 2026 "A World of Wonder" poster.
- Bios and photos: Joshua Brodbeck (Artistic Director), Daniel D. Hursey (Director Emeritus), Nathan Hamm (Accompanist); guest bios for Elisabeth von Trapp and Jon Powers.
- YouTube recordings of past concerts.

Absent; do not fabricate: testimonials, audience quotes, press quotes, attendance numbers, member counts, a phone number, posters after 2022 other than 2026.

## Product Principles

1. **Next concert first.** The upcoming concert, with date, time, venue address and a ticket path, is the first thing every visitor sees.
2. **Never stale, never contradictory.** Dates drive what is shown; one source of truth for every fact (contact, rehearsal time, channels).
3. **Legible before clever.** The core audience skews older and often reads on phones; readability outranks expression.
4. **Heritage is the identity.** 57 seasons, guest artists and the poster archive carry the brand, not template value props.
5. **Plain, warm, specific copy.** Concrete facts over mission-statement filler.

## Accessibility & Inclusion

Target WCAG 2.2 AA. Audience skews older: generous body text size, strong contrast (text on solid surfaces, never on photos or saturated fills), large tap targets, real alt text for posters (title, season, year) and people. Event facts must exist as text, never only inside an image.
