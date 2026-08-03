# Animation Boilerplate

Attribute-driven GSAP animations for Webflow. Add data attributes in the Designer, no per-project JavaScript required.

Includes load animations with FOUC prevention, scroll animations, a SplitText bridge that survives resize, a configurable parallax system, and Lenis smooth scrolling (desktop only).

**This is a starter, not a dependency.** Each project gets its own copy via **Use this template** and owns it from there. Improvements don't flow back automatically — if you build something worth keeping, port it into the boilerplate by hand so the next project starts with it.

---

## Quick start

```bash
npm install
npm run dev
```

Then in Webflow, **Project Settings → Custom Code → Footer**:

```html
<script type="module" src="http://localhost:5173/src/main.js"></script>
```

Publish to your staging domain and the Webflow site now runs your local file with hot reload. (`http://localhost` is exempt from mixed-content blocking, so this works on an `https` `.webflow.io` domain.)

## Going live

```bash
npm run build
```

Produces `dist/main.js` — a single self-contained IIFE with GSAP and Lenis bundled in. At ~143 kB it won't fit in Webflow's custom code field, so it has to be hosted:

- **jsDelivr** — un-ignore `dist/` in [.gitignore](.gitignore), commit the build, tag a release, then reference `https://cdn.jsdelivr.net/gh/<org>/<repo>@<tag>/dist/main.js`. Always pin the tag; `@latest` is cached hard and can't be rolled back quickly.
- **Cloudflare Pages / Netlify** — drag `dist/` in, use the resulting URL. Better if you'd rather not commit build output.

Swap the footer script tag to the hosted URL before the client's domain goes live.

## Required CSS

Load animations rely on elements starting hidden. Add this to Webflow's site-wide custom code (or an embed) — without it, content flashes in its untweened position before animating:

```css
[data-anim-load] { visibility: hidden; }
```

The JS reveals these once webfonts have loaded. Nothing else is required — SplitText generates its own mask wrappers with the right `overflow`.

---

## Attributes

### Load animations

Run once on page load.

| Attribute | Effect |
| --- | --- |
| `data-anim-load="lines"` | Lines rise up behind masks, staggered top to bottom. Needs `data-split="lines"`. |
| `data-anim-load="words"` | Words rise up behind line masks, staggered. Needs `data-split="words"`. |
| `data-anim-load="fade"` | Opacity only, no movement. |
| `data-anim-load="children-fade"` | Fades direct children in sequence. |
| `data-anim-load-delay="0.4"` | Extra delay in seconds, added to the element's own timing. |
| `data-fouc-prevent` | Skips the auto-reveal. Use when you're handling visibility yourself. |

### Scroll animations

Same vocabulary, triggered on entry instead. Play once forward; they re-arm only after the element scrolls back past the top of the viewport.

| Attribute | Effect |
| --- | --- |
| `data-anim-scroll="lines"` | Lines rise in. Needs `data-split="lines"`. |
| `data-anim-scroll="words"` | Words rise in. Needs `data-split="words"`. |
| `data-anim-scroll="fade"` | Opacity fade. |
| `data-anim-scroll="children-fade"` | Staggers direct children — lists, grids, card rows. |

### Text splitting

Required on any element using a `lines` or `words` animation. Re-splits automatically on resize and rebuilds the animation with it.

| Value | Splits into |
| --- | --- |
| `data-split="lines"` | Lines, masked |
| `data-split="words"` | Words + lines, masked at line level |
| `data-split="chars"` | Chars + lines, masked at char level |
| `data-split="rich-lines"` | Lines, but splits each child separately so nested markup (links, spans, `<em>`) survives |

Generated classes for styling: `.line-mask`, `.word-mask`, `.char-mask`.

### Parallax

Put `data-parallax="trigger"` on the element whose scroll position drives the movement. Everything else is optional.

| Attribute | Default | Effect |
| --- | --- | --- |
| `data-parallax="trigger"` | — | Required. Defines the scroll range. |
| `data-parallax="target"` | trigger itself | Optional child to move instead of the trigger. |
| `data-parallax-direction` | `vertical` | `vertical` (yPercent) or `horizontal` (xPercent). |
| `data-parallax-start` | `20` | Start offset, % of the target's size. |
| `data-parallax-end` | `-20` | End offset, % of the target's size. |
| `data-parallax-scroll-start` | `top bottom` | ScrollTrigger start, auto-wrapped in `clamp()`. |
| `data-parallax-scroll-end` | `bottom top` | ScrollTrigger end, auto-wrapped in `clamp()`. |
| `data-parallax-scrub` | `true` | `true` for 1:1, or a number for smoothing lag in seconds. |
| `data-parallax-disable` | — | `mobile` (≤479), `mobileLandscape` (≤767) or `tablet` (≤991). Cumulative — `tablet` also disables below. |

The `clamp()` wrapper means the animation never starts mid-travel for elements already on screen at load.

---

## Adding a variant

**Non-split** — query the attribute, tween. Add it to `initLoadAnimations` or `initScrollAnimations`:

```js
document.querySelectorAll("[data-anim-load=scale]").forEach((el) => {
  const delay = parseFloat(el.getAttribute("data-anim-load-delay")) || 0;
  gsap.from(el, { scale: 0.9, duration: 1, ease: "expo.out", delay: globalLoadDelay + delay });
});
```

**Split-based** — wait for `splitReady` and hand the tween back via `register()`. That's what lets SplitText kill and rebuild it on resize; a tween you create without registering will break on the first resplit:

```js
document.querySelectorAll("[data-anim-load=chars]").forEach((el) => {
  el.addEventListener("splitReady", (e) => {
    const { chars, register } = e.detail;
    if (!chars?.length) return;
    register(gsap.from(chars, { yPercent: 100, stagger: 0.02, ease: "power3.out" }));
  });
});
```

Then add the attribute to the tables above so the rest of the team can find it.

---

## Gotchas

**Lenis only runs on `(pointer: fine)`.** It's never instantiated on touch devices — `lenis` is `null` there. Anything you write that touches it needs `lenis?.resize()`, not `lenis.resize()`.

**`initTextSplit()` runs last, deliberately.** It dispatches `splitReady`, so every listener has to be attached before it fires. If you add a new split-based animation module, call it before `initTextSplit()` in the init block.

**Everything text-related waits on `document.fonts.ready.`** Lines are measured against real webfont metrics, so splitting earlier would break at the wrong points.

**A `lines`/`words` animation without a matching `data-split` silently does nothing.** The element gets revealed by the FOUC pass and then just sits there — no error. First thing to check when an animation doesn't fire.

---

## Dependencies

GSAP 3 (ScrollTrigger, SplitText) and Lenis, both bundled into the build — nothing loaded from a CDN at runtime. All GSAP plugins including SplitText are free for commercial use since the Webflow acquisition, so bundling them is fine.
