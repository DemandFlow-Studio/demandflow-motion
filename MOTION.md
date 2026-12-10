# Motion principles

How DemandFlow animates. Read this before adding motion to any site. Every motion pass, by a person or by Claude, is judged against it.

Principle 1 matters most: it decides how much motion a site gets, or whether it gets any.

## 1. Purposeful

Motion serves the brand and the goal of the site. Nothing gets animated for the sake of it.

- Add moments of delight where they make sense.
- Direct focus and attention to what's important.
- Don't overwhelm.
- Fit the audience. A younger audience gets more striking, dynamic, interesting motion. An older audience gets subtler, slower, gentler motion.

## 2. Sleek, selective, expensive

Motion is only good when it feels expensive and thought out. Otherwise it hurts the brand, like a badly made pop-up ad. Be selective about whether to animate something and how: often there's one specific way it looks right.

- Expo-out based eases, often a custom ease built on expo out. The small customisation is what makes it feel different.
- Always at least 60fps.
- Mostly masked reveals. Little rotation and no odd scales.
- Text: word reveals on headings, line reveals on paragraphs.
- Lots of parallax.
- Small staggers, never big ones.
- Direction matters: staggers and eases can both be directional.
- Durations long enough to feel premium, short enough to feel responsive, and varied where needed.
- 3D used sparingly, but in unique ways.

## 3. Rhythm

Motion feels aware of the user and follows them. As they scroll, it guides the eye down the page as one cohesive experience. People scroll fast and then scroll back up to look at things, so the rhythm should engage and guide without overwhelming.

Reference: [rioproperty.co.za](https://www.rioproperty.co.za/)

## 4. Lenis is a bonus, not a default

Smooth scroll is for extra-premium, luxury or heavily animated sites, where it adds to the luxury feel. Used by default it's an anti-pattern.

## 5. Budget per page

Keep the moments of magic for special occasions so the page doesn't overwhelm.

## 6. Never move what people are using

Nav, forms, and controls people are interacting with stay still.

## 7. Reveals replay

When someone scrolls back up and comes down again, the reveals play again.

## 8. Every site gets page transitions

Use the View Transitions API on every site, even if it's only a basic fade. It adds a lot to the experience with little effort or overhead.

Reference: [hishaamfataar.com](https://hishaamfataar.com) uses view transitions to mask content out between pages.

## Not a principle

"Never bouncy". Bouncy motion makes sense in some places.

---

## Optional patterns

### Footer easter egg

A small interactive surprise in the footer, for the right sites. Examples: a cursor-lit emboss on the logo lockup, a lockup that breaks into pixels around the pointer and settles back, a logo that draws itself on hover.

- **Fits:** friendly, bespoke brands and younger audiences.
- **Doesn't fit:** conservative or enterprise audiences.
- Pointer-only, never blocks content, and off under reduced motion.

---

## Inspiration

A starting point for ideas and new techniques. Add to it whenever you find a good reference.

- [Aristide Benoist](https://aristidebenoist.com): expo-out eases, masked reveals, parallax, sleekness.
- [Ilja van Eck](https://www.awwwards.com/ilja-van-eck/): Webflow developer, co-founder of Osmo.
- [Dennis Snellenberg](https://dennissnellenberg.com)
- [rioproperty.co.za](https://www.rioproperty.co.za/): rhythm down the page.
- [hishaamfataar.com](https://hishaamfataar.com): masked View Transitions page transitions.
