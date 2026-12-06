---
target: homepage AI tells
total_score: 24
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 3
target_identity: "file:/Volumes/Dock/DCC-website/src/pages/index.astro"
target_fingerprint: "sha256:da2334966711ff0cfa0145bc1787a7ac3f14baa236566a72213f6b77ffae4525"
target_path: /Volumes/Dock/DCC-website/src/pages/index.astro
timestamp: 2026-12-06T16-40-54Z
slug: src-pages-index-astro
---
Method: dual-agent (A: design review · B: detector)
Focus: AI tells in the shipped Concept C homepage.

Key finding: every flagged line of copy is inherited verbatim from design-handoff/concept-c-desktop.html (the approved reference), not written during the build.

Heuristics: 1:3 2:3 3:3 4:4 5:3 6:3 7:n/a 8:2 9:3 10:n/a. Total 24/32.

Detector: source scan 11 advisory (off-scale font sizes and radii, DESIGN.md drift). Live 1440 and 390: kicker-above-heading x3 (Next concert, Join the chorus, Give), cream-palette x1 (#FFFDF8). Both pinned by approved design. Side-tab on the timeline is suppressed by config and is a false positive.

Priority issues:
- [P1] Template copy: "Our mission is simple" (Community), slogan H2s (Give, Join, Community), triads (hero story, timeline intro, "Rest up, then do it again"). Fix: factual headlines and plain sentences. /impeccable clarify
- [P1] Heritage missing: 57 seasons, von Trapp 2017/2026, Jon Powers 2019, posters since 2009, YouTube recordings absent; "since 1969" repeated 3 times instead. /impeccable clarify + layout
- [P1] Unsourced or drifting facts: "Give in two minutes", "Thirty-some Monday nights", "Baroque, popular and guest artists", "57 years". /impeccable clarify
- [P2] Four "Get notified" CTAs on the first phone screen in the tba state, all leading to a mailto; no past-concert/recording path the day after a concert. /impeccable distill
- [P2] Stock interaction and system-default details: arrow + translateX/shadow hover, tabular numerals everywhere, alliterative caption "Notes and nerves". /impeccable quieter / polish
- [P3] Same kicker -> H2 -> lede -> CTA skeleton in Concert, Join, Give (kickers pinned). Vary content, not layout. /impeccable layout
