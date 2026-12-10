# Recipes

Each recipe is one plain GSAP function in [src/recipes](../src/recipes). It builds a paused animation, and the system decides when it plays.

## Text and section intros

| `data-motion` | Use on | Notes |
| --- | --- | --- |
| `intro` | A section intro wrapper | Eyebrow (`[data-motion-eyebrow]`), heading (`words`), paragraphs (`lines`), then `[data-motion-target]` extras, as one moment on one trigger. The default for section headings. |
| `words` | A heading on its own | Words rise behind line masks. |
| `lines` | A paragraph or rich text on its own | Lines rise behind masks. Rich text splits per paragraph so links survive. |

Text re-splits on resize and when fonts load, without interrupting a reveal. `<br>`s that CSS hides at the current size are ignored, so designed line breaks per breakpoint hold.

## Elements and groups

| `data-motion` | Use on | Notes |
| --- | --- | --- |
| `fade` | Anything that shouldn't move | Opacity only. |
| `slide-up` | Single elements | Rises into place. Put it in an `overflow: hidden` parent. |
| `children-fade` | FAQ items, lists, logo rows | Staggers direct children, or `[data-motion-target]` descendants. |
| `children-slide-up` | Service rows, card grids | Each target in its own `overflow: hidden` wrapper. |
| `children-clip` | Cards | Each card uncovered by a mask growing from one edge (`data-motion-edge`), staggered. |

Direction for any group: `data-motion-from="start | end | center | edges | random"`.

## Media

| `data-motion` | Use on | Notes |
| --- | --- | --- |
| `clip-scale` | Hero and feature media | Wipes in while the image settles from 1.25 scale. |
| `image-reveal` | Feature images, case-study stills | The mask slides in while the image counter-slides. Markup: clipping element → mask (first child or `[data-motion-mask]`) → img/video. `data-motion-edge` sets the direction. |
| `parallax` | Media in an `overflow: hidden` wrapper | Scrubbed. Moves `[data-motion-target]` or itself. `data-motion-amount`, `-direction`, `-scrub`. |

## CTA moments

| `data-motion` | Use on | Notes |
| --- | --- | --- |
| `magnetic` | The primary CTA button | Leans toward the pointer, settles back. Pointer devices only. Holds still while pressed. `data-motion-strength="0.3"`. |
| `sheen` | A CTA button or band | A soft band of light passes across once on reveal. `data-motion-color`. |
| `counter` | Stat numbers | Counts up to the number in the text, keeping its format (`R1,250+`). |

## Options (any recipe)

| Attribute | Default | Effect |
| --- | --- | --- |
| `data-motion-on="load"` | scroll | Play once on page load instead of on scroll. |
| `data-motion-delay="0.3"` | 0 | Seconds before playing. |
| `data-motion-start="top 80%"` | `top 90%` | Where a scroll reveal plays. |
| `data-motion-duration` | per recipe | Token name (`md`, `lg`…) or seconds. |
| `data-motion-ease` | `out` | Token name, custom ease name, or any GSAP ease. |
| `data-motion-stagger` | per recipe | Token name or seconds. |
| `data-motion-follow` | `follow` | `intro` only: gap between its parts. |
| `data-motion-disable` | – | `mobile`, `mobileLandscape` or `tablet` turns it off at that size and below (shown straight away, never hidden). |

## Scroll behaviour

Reveals play when the element's top passes 90% of the viewport. They reset once the element is fully back below the fold, so they replay on the next scroll down but never reset while visible.

## Page transitions

Not an attribute: they come from the head snippet on every page. The default is a short crossfade. For a masked transition, add `data-motion-transition="mask"` to `<html>`. Same-origin page loads only. Browsers without View Transitions navigate normally.

## Writing a recipe

```js
// (el, m) => a paused GSAP animation, a handle with play/pause, or null if it manages itself
export default function myRecipe(el, m) {
  return m.gsap.from(el, {
    opacity: 0,
    duration: m.option("duration", "duration", "md"), // attribute → token → default
    ease: m.option("ease", "ease", "out"),
    paused: true,
  });
}
```

`m` holds `gsap`, `ScrollTrigger`, `SplitText`, `tokens`, `attr(el, name)`, `option(...)`, `split(target, config, build)` for text, `sequence([{ anim, at }])` to play parts as one moment, and `onCleanup(fn)` for listeners. Add it to `recipes` in [src/index.js](../src/index.js) and to this page.
