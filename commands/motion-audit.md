---
description: Read-only report on a site's current motion setup and what a motion pass would need
argument-hint: <live or staging URL, or nothing for the current repo>
---

Use the `motion` skill. Audit the site at $ARGUMENTS (or the current project if empty). **Change nothing.**

Report, briefly:

1. **Situation:** A, B or C, and why.
2. **Libraries:** GSAP version and plugins (flag mixed versions), Lenis, Swiper, Finsweet, anything else motion-related, and how each is loaded.
3. **Existing motion:** Webflow Interactions (count of `data-w-id`), inline scripts that animate things and what they target, `data-anim-*` or `data-motion` attributes already in use.
4. **Risks:** conflicts or fragile spots a motion pass would need to avoid.
5. **Install:** the exact tags or code needed to add the system to this site.

End with: "Ready for /motion-pass?"
