# Animation Boilerplate

Attribute-driven GSAP animations for Webflow. Add data attributes in the Designer, no per-project JavaScript required.

Includes load animations with FOUC prevention, scroll animations, a SplitText bridge that survives resize, a configurable parallax system, and Lenis smooth scrolling (desktop only).

**This is a starter, not a dependency.** Each project gets its own copy via **Use this template** and owns it from there. Improvements don't flow back automatically — if you build something worth keeping, port it into the boilerplate by hand so the next project starts with it.

---

## How this fits with the Custom Code Dev Workflow

Read **[DemandFlow — Custom Code Dev Workflow](https://app.clickup.com/9015007933/v/dc/8cnc6nx-41275/8cnc6nx-23295)** first if you haven't. It covers the setup that applies to every project we build: VSCode → GitHub → Cloudflare Pages for deploys, and Requestly for local development against a live Webflow page.

This repo is a pre-built version of what that doc has you create by hand. Specifically:

| In the workflow doc | With this starter |
| --- | --- |
| **Creating a New Project From Scratch**, steps 1–5 (scaffold, Vite config, npm scripts, entry file, .gitignore) | Skip. **Use this template** gives you all of it, plus the animation system. |
| Step 6 onward (push to GitHub, connect Cloudflare Pages, add the script tag) | Follow exactly as written. |
| Setting Up Requestly, Daily Development Workflow, Deploying to Production, Troubleshooting | Follow exactly as written. Nothing here changes them. |

Everything else in that doc — file structure, `public/` for CSS, coding conventions, the `data-*` selector rule — this repo already follows.

**One deliberate difference.** The workflow doc says to load libraries like GSAP from a CDN in Webflow and use them as globals. This starter bundles GSAP and Lenis into `main.js` via npm instead, so the animation system is self-contained and version-locked per project. **Don't add the GSAP CDN script tag in Webflow** — you'd load a second copy of GSAP, and the plugins would register against the wrong instance. If a project needs other libraries (Swiper, Finsweet), the CDN-and-globals approach in the workflow doc is still fine for those.

---

## Quick start

1. **Use this template** on GitHub → new private repo for the project.
2. Clone it, then:

```bash
npm install
```

3. Connect Cloudflare Pages (workflow doc, step 7). Build command `npm run build`, output directory `dist`.
4. Add both tags in Webflow (below).
5. Set up two Requestly rules (below), then `npm run dev`.

## Webflow setup

**Project Settings → Custom Code → Footer**, or **Page Settings → Before `</body>`**. The stylesheet must come before the script:

```html
<link rel="stylesheet" href="https://project-name.pages.dev/styles.css">
<script src="https://project-name.pages.dev/main.js"></script>
```

These URLs assume Cloudflare Pages, per the workflow doc — `project-name` is your Pages project. Hosting elsewhere, swap the origin; the paths (`/main.js`, `/styles.css`) stay the same.

Both tags are required. `styles.css` hides load-animated elements so they don't flash in before animating; `main.js` reveals and animates them.

## Local development

Two Requestly redirect rules, one per file:

| If request URL contains | Redirect to |
| --- | --- |
| `project-name.pages.dev/main.js` | `http://localhost:5173/src/main.js` |
| `project-name.pages.dev/styles.css` | `http://localhost:5173/styles.css` |

The JS rule points at `/src/` because Vite serves source from there; the CSS rule points at the root because `public/` files are served from `/`. Group both in a per-project folder so you can toggle them together, and keep them off when you're not actively developing. Full detail in the workflow doc.

Then `npm run dev` and open the Webflow page in Chrome.

## Going live

```bash
git add . && git commit -m "feat: hero scroll animations" && git push
```

Cloudflare Pages rebuilds and deploys in ~30–60 seconds, same URL. `dist/` stays gitignored — Cloudflare builds from source, so there's never a build artifact to commit.

`npm run build` locally is only for checking the bundle before you push.

## Styles

[public/styles.css](public/styles.css) holds the two rules the load animations depend on:

```css
[data-anim-load] { visibility: hidden; }
[data-fouc-prevent] { visibility: visible !important; }
```

The JS reveals `[data-anim-load]` elements once webfonts have loaded, which is what prevents the flash of unstyled text. Nothing else is required — SplitText generates its own mask wrappers with the right `overflow`.

Project-specific CSS can go in this same file. It's copied to `dist/` as-is, not bundled or processed.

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
| `data-fouc-prevent` | Opts out of being hidden — the element is visible from the first paint and never animates in. |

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

**If `main.js` fails to load, animated content stays invisible.** The stylesheet hides it and the JS is what reveals it. So the usual Requestly mistake — rules toggled on with no dev server running — doesn't fail quietly here, it blanks the page's content. Check that first when a page looks empty, then check the Network tab for a failed `main.js`.

**Don't load GSAP from a CDN in Webflow.** It's bundled in `main.js`. A second copy breaks plugin registration.

**Lenis only runs on `(pointer: fine)`.** It's never instantiated on touch devices — `lenis` is `null` there. Anything you write that touches it needs `lenis?.resize()`, not `lenis.resize()`.

**`initTextSplit()` runs last, deliberately.** It dispatches `splitReady`, so every listener has to be attached before it fires. If you add a new split-based animation module, call it before `initTextSplit()` in the init block.

**Everything text-related waits on `document.fonts.ready`.** Lines are measured against real webfont metrics, so splitting earlier would break at the wrong points.

**A `lines`/`words` animation without a matching `data-split` silently does nothing.** The element gets revealed by the FOUC pass and then just sits there — no error. First thing to check when an animation doesn't fire.

---

## Dependencies

GSAP 3 (ScrollTrigger, SplitText) and Lenis, both bundled into the build — nothing loaded from a CDN at runtime. All GSAP plugins including SplitText are free for commercial use since the Webflow acquisition, so bundling them is fine.
