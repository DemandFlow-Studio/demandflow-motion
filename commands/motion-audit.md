---
description: Read-only report on a site's current motion setup and what a motion pass would need
argument-hint: <live or staging URL, or nothing for the current repo>
---

Use the `motion` skill. Audit the site at $ARGUMENTS (or the current project if empty). **Change nothing.**

Report, briefly:

1. **Situation:** A, B or C, and why.
2. **Libraries:** GSAP version and plugins (flag mixed versions), Lenis, Swiper, Finsweet, anything else motion-related, and how each is loaded.
3. **Existing motion:** Webflow Interactions (count of `data-w-id`), site scripts that animate things and what they target, `data-anim-*` or `data-motion` attributes already in use (including on `<html>`), code that reads scroll position or speed.
4. **Page transitions:** does every page opt in to View Transitions (head snippet in the shared layout)?
5. **Upgrades to existing motion** (opt-in): for each animated thing, what it does now, a proposed change, and why.
6. **Risks:** conflicts or fragile spots a motion pass would need to avoid.
7. **Install:** the exact snippet, tags or code needed to add the system to this site.

End with: "Ready for /motion-pass?"
