---
target: delawarechorus.com full site
total_score: 13
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 3
target_identity: "url:https://www.delawarechorus.com/"
timestamp: 2026-12-06T00-46-46Z
slug: www-delawarechorus-com
---
Method: dual-agent (A: design review · B: detector + browser evidence). Browser overlay injection failed (localhost request blocked from the public HTTPS page); CLI detector ran on saved HTML and live URLs.

## Design Health Score
| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 1 | Concert day (Sat Dec 5, 3 & 5pm) is not on Home; Eventbrite "Buy Tickets" opens to "sales ended" with no door-sales note |
| 2 | Match system / real world | 2 | "2026-2027 Season" shows one concert; "50 years" (it is 57); ticket card has no date/price |
| 3 | User control & freedom | 3 | Simple site, nothing traps |
| 4 | Consistency & standards | 1 | Three button styles, three director emails, two YouTube channels, multiple/hidden h1s |
| 5 | Error prevention | 2 | Ticket CTA dead-ends; email link causes mobile horizontal scroll |
| 6 | Recognition over recall | 2 | Date/venue for winter concert live mainly in poster image with alt="" |
| 7 | Flexibility & efficiency | n/a | Persuade surface |
| 8 | Aesthetic & minimalist | 1 | Filler copy, 477-word bio, stale guests, host-credit footer, leaked comment text |
| 9 | Error recovery | 1 | No fallback when ticket sales end |
| 10 | Help & documentation | n/a | Persuade surface |
| Total | | 13/32 (41%) | Poor |

Dimension scores (1-10): Layout 4 · Visual hierarchy 3 · Typography 4 · Spacing 5 · Mobile 4.

## Priority Issues
- [P0] Next concert invisible; ticket path dead-ends. Fix: event-first Home module with on-sale / at-door / past states, facts in text.
- [P1] Comment-as-CMS: hand-typed HTML comments hide/show events; WordPress converts -- to en-dash, leaking "<!– End Winter –>" as visible text; past April 2026 von Trapp concert left commented out in source (stale). Fix: real events data.
- [P1] Contrast: white Poppins 300 on teal #3197ad 3.41:1; white on green #8bbf42 2.18:1; green on purple 3.02:1; image-overlay headings 1.8-2.2:1.
- [P1] Join/audition path buried ~2.3 mobile screens down About; three inconsistent emails incl. personal address.
- [P2] Template clutter: three-up value-prop cards, host-credit footer, inconsistent buttons, broken heading outline, checkbox-hack mobile menu, filename/empty alt text.

## Top 5 structural fixes
1. Event-first IA with a real events model.
2. Audience routes: Concerts / Sing with us (adult + youth) / Support / About; keep old URLs via redirects.
3. Text-on-neutral color system; brand colors as accents only; two type families max.
4. Real footer + single source of contact truth.
5. Past-seasons archive as an asset (posters 2009-2022+, guests, recordings) with real alt text; bios behind progressive disclosure.

## Aesthetic directions
A. The Concert Program (printed playbill). B. Sanctuary Light (photography-led, reverent, seasonal). C. Broadside Seasons (poster archive as identity, civic letterpress).
