# Recipes

Each recipe is one plain GSAP function in [src/recipes](../src/recipes). It builds a paused animation, and the system decides when it plays.

| `data-motion` | Use on | Notes |
| --- | --- | --- |
| `words` | Headings | Words rise behind line masks. Splits itself, re-splits on resize. |
| `lines` | Paragraphs, rich text | Lines rise behind masks. Rich text splits per paragraph so links survive. |
| `fade` | Anything that shouldn't move | Opacity only. |
| `slide-up` | Single elements | Rises into place. Put it in an `overflow: hidden` parent. |
| `children-fade` | Card grids, lists, logo rows | Staggers direct children, or `[data-motion-target]` descendants. |
| `children-slide-up` | Card grids, lists | Each target in its own `overflow: hidden` wrapper. |
| `clip-scale` | Hero and feature media | Wipes in while the image settles from 1.25 scale. Scales `[data-motion-target]` or the first img/video. |
| `parallax` | Media in an `overflow: hidden` wrapper | Scrubbed. Moves `[data-motion-target]` or itself. |
| `counter` | Stat numbers | Counts up to the number in the text, keeping its format (`R1,250+`). |

## Options (any recipe)

| Attribute | Default | Effect |
| --- | --- | --- |
| `data-motion-on="load"` | scroll | Play once on page load instead of on scroll. |
| `data-motion-delay="0.3"` | 0 | Seconds before playing. |
| `data-motion-start="top 80%"` | `top 90%` | Where a scroll reveal plays. |
| `data-motion-duration` | per recipe | Token name (`md`, `lg`…) or seconds. |
| `data-motion-ease` | `out` | Token name, custom ease name, or any GSAP ease. |
| `data-motion-stagger` | `tight` | Token name or seconds. |
| `data-motion-disable` | – | `mobile`, `mobileLandscape` or `tablet` turns it off at that size and below. |

Parallax only: `data-motion-amount="20"` (% each way), `data-motion-direction="horizontal"`, `data-motion-scrub="0.5"`.

## Scroll behaviour

Reveals play when the element's top passes 90% of the viewport. They reset once the element is fully back below the fold, so they replay on the next scroll down but never reset while visible.

## Page transitions

Not an attribute: they come from `motion.css` on every page. The default is a short crossfade. For a masked transition, add `data-motion-transition="mask"` to `<html>`. Same-origin page loads only. Browsers without View Transitions navigate normally.

## Writing a recipe

```js
// (el, m) => a paused GSAP animation, or null if it manages itself
export default function myRecipe(el, m) {
  return m.gsap.from(el, {
    opacity: 0,
    duration: m.option("duration", "duration", "md"), // attribute → token → default
    ease: m.option("ease", "ease", "out"),
    paused: true,
  });
}
```

`m` holds `gsap`, `ScrollTrigger`, `SplitText`, `tokens`, `attr(el, name)`, `option(...)` and `split(target, config, build)` for text. Add it to `recipes` in [src/index.js](../src/index.js) and to the table above.
