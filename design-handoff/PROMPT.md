# Prompt for Claude Code

Paste everything below the line into Claude Code, opened in the root of the Astro repo, after unzipping this folder there as `design-handoff/`.

---

Redesign this Astro site for the Delaware Community Chorus to match the approved design, "Concept C: Community & Acoustic Resonance." The current site uses a concert-program/booklet design (Bodoni Moda and Atkinson Hyperlegible, cover/spread/page sections). I'm replacing that visual design entirely, but keep the Astro project, the build setup and anything that works under the hood.

## Read first
1. `design-handoff/concept-c-spec.md`: tokens, type, structure and behavior.
2. `design-handoff/concept-c-desktop.html` and `design-handoff/concept-c-mobile.html`: static exports of the approved design. Open them in a browser and match them closely. They're references, not code to paste: rebuild them as proper Astro components with real CSS, not inline styles.
3. `design-handoff/assets/`: official logos and the photos the design uses.
4. The existing repo: read `src/`, `astro.config.*`, `package.json` and `src/styles/global.css`.

Before changing anything, give me a short plan: what you'll keep, what you'll replace, the component list and the content files. Then build it.

## Keep from the current build
- The Astro setup, the `astro:assets` image pipeline, @fontsource self-hosting, the skip link and other accessibility work.
- These real links and facts, which are already correct in the current page:
  - Eventbrite event for the Holiday concert: https://www.eventbrite.com/e/2004270489989
  - PayPal donate: https://www.paypal.com/donate/?hosted_button_id=NNK2GCS6YP8JG
  - YouTube: https://www.youtube.com/channel/UC27MZhAUAzi5qXkjKlJp9Dw
  - Facebook: https://facebook.com/DelawareCommunityChorus
  - director@delawarechorus.com (auditions) and questions@delawarechorus.com (everything else)
  - Ticket note: tickets are sold online through Eventbrite, by any chorus member, and at the door; student tickets are sold at the door and by chorus members.
- The existing photos already in the repo, where they match the design. Add the new ones from `design-handoff/assets/` through `astro:assets`.

## Remove
- **Everything about the Delaware Youth Chorale.** It was a two-year experiment and is no longer active. No mentions, rehearsal rows, links or photos featuring youth singers. When you're done, grep the source and the build output for "Youth" and "Chorale" and confirm there are zero matches.
- The booklet/spread/page metaphor, Bodoni Moda and Atkinson Hyperlegible, and the green full-bleed "stock" panels.
- **Do not delete any files.** If a component, style or asset is retired, move it to `src/_retired/` (excluded from the build) or leave it unused, and list what you retired.

## Build
- Brand colors, the Concept C palette, Figtree and Literata (via @fontsource), radii and spacing exactly as in the spec. Put the tokens in CSS custom properties in `global.css`, replacing the old ones.
- Use the **official horizontal logo** from `design-handoff/assets/dcc-logo-horizontal.png`. The logo on the old WordPress site is cropped through the final "S", so don't reuse that one if it's in the repo. Keep the logo on light backgrounds only.
- Homepage sections in the order the spec gives: color stripe and header, hero with the three paths (Hear/Sing/Help), next-concert bar, season timeline, Join the chorus with the audition form, community section, Give with the amount picker, and footer with newsletter signup.
- **Mobile is first-class.** Test at 390px and 1440px. On phones: the nav collapses to a 44px menu button with an accessible disclosure menu (no JavaScript framework needed), the timeline goes vertical, and a sticky bottom ticket bar stays visible while scrolling. Touch targets must be at least 44px.

## Content model (so I can update the site without touching components)
Move editable content out of the markup into `src/content/` collections or `src/data/*.ts|json`:
- **concerts**: title, subtitle, season (holiday/spring), year, status (`on-sale` | `announced` | `tba` | `performed`), performances (date, time, ticket URL each), venue, prices, poster image and an optional YouTube link. The homepage hero path, the next-concert bar and the mobile ticket bar all read from this. With no `on-sale` concert, they show the next `tba` concert as "Date announced in January" with a "Get notified" action (to the newsletter signup) instead of "Get tickets".
  - Seed it with: **A World of Wonder** (2026 Holiday Concert, Christmas music from around the globe, Saturday, December 5, 2026, 3:00 PM and 5:00 PM, Asbury United Methodist Church, 55 W. Lincoln Ave, Delaware; Adults $20, Students $5, Children under 5 free; status `performed` since it has now happened). Also seed **Spring Concert 2027** (status `tba`; it usually falls in April or May; dates are set once the semester begins). Show me both states by temporarily flipping A World of Wonder to `on-sale`.
- **site settings**: ticket provider name and base URL, PayPal link, emails, P.O. Box 116, Delaware, OH 43015, Kroger Community Rewards number NF831, social links, and EIN. **Render the EIN sentence only when an EIN value is set.** Never ship a placeholder like "[EIN]".
- **giving levels**: Friend $1 to $99, Contributor $100 to $249, Benefactor $250 to $499, Silver Benefactor $500 to $999, Gold Benefactor $1,000 and above, each with the picker amount from the spec.
- **leadership**: Joshua Brodbeck (Artistic Director), Nathan Hamm (Accompanist), Daniel D. Hursey (Director Emeritus).
- **season timeline**: the five steps from the spec.

## Interactive pieces (small vanilla scripts or Astro islands; keep JavaScript minimal)
- **Ticket buttons:** one per performance, linking to that performance's ticket URL. Keep all ticket links behind the ticket-provider setting so switching from Eventbrite to Ticket Tailor later is a data change, not a component rewrite.
- **Audition form:** the site is static and I haven't chosen a host, so post to a configurable form endpoint (`PUBLIC_FORM_ENDPOINT`, e.g. Formspree or Netlify Forms). If it isn't set, the submit button opens a prefilled `mailto:director@delawarechorus.com` with name, voice part and note in the body. Label every field, use real `<button>`s for the voice-part chips (`aria-pressed`), and make sure it works with JavaScript off (mailto fallback).
- **Gift picker:** chips update the recognition-level line and the "Give $X" button label. The button goes to the PayPal donate link. Check whether PayPal hosted donate buttons accept a preset amount. If they don't, don't fake it: label the button "Give on PayPal" and show the chosen amount as guidance.
- **Newsletter signup:** keep the current mailto approach to questions@ for now, behind a setting I can later point at Constant Contact.

## Copy rules
- Use only facts given here, in the spec, or already in the current site. Don't invent statistics, member counts, quotes or history. If something is missing, leave a clearly marked TODO comment in the content file, not in visible copy.
- No em dashes in visible copy. Use commas, colons or parentheses.
- Keep the tagline "Sharing the gift of song to Central Ohio since 1969." The chorus was founded in 1969 (57 years as of 2026); the 60th anniversary falls in 2029.
- Credit photos: "Photos: No Filter Photography."

## Quality bar (check each before you say you're done)
- `astro build` passes with no errors or warnings you introduced.
- Visual check at 390px and 1440px against the reference HTML files, using a browser or Playwright screenshots if available. List any intentional differences.
- Text contrast at least 4.5:1 (the spec's "deep" colors exist for this; don't put body text in the bright brand colors on light backgrounds).
- Keyboard: every control is reachable and visibly focused, and the mobile menu closes with Escape without trapping focus.
- Zero "Youth"/"Chorale" matches and zero "[EIN]" or lorem in the build output.
- Static output (`output: 'static'`), host-agnostic. Add a short `DEPLOY.md` covering upload to DreamHost (current host) and Cloudflare Pages from GitHub.

When finished, summarize what changed, what you retired to `src/_retired/`, any TODOs, and how to update the next concert's dates.
