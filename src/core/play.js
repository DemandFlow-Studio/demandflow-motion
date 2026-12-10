/* ==========================================================================
   When animations play
   --------------------------------------------------------------------------
   Recipes only build a paused animation (a GSAP tween/timeline, or a handle
   with play / pause / finish). These helpers decide when it runs, so every
   recipe gets the same load and scroll behaviour.
   ========================================================================== */

// Jump any animation or handle to its end state.
export const finish = (a) => (a.finish ? a.finish() : a.progress(1).pause());

// Plays once after load, after the site's loadDelay plus the element's own delay.
export function playOnLoad(animation, delay, { gsap }) {
  gsap.delayedCall(delay, () => animation.play());
}

// Plays when the element crosses `start`. Resets once the element is fully back
// below the fold, so it replays on the next scroll down (MOTION.md: reveals
// replay) without ever resetting while it's still visible.
export function playOnScroll(el, animation, start, delay, { gsap, ScrollTrigger }) {
  let call = null;
  ScrollTrigger.create({
    trigger: el,
    start,
    onEnter: () => {
      call?.kill();
      call = delay ? gsap.delayedCall(delay, () => animation.play()) : (animation.play(), null);
    },
  });
  ScrollTrigger.create({
    trigger: el,
    start: "top bottom",
    onLeaveBack: () => {
      call?.kill();
      animation.pause(0);
    },
  });
}

// Plays several animations as one moment, each starting `at` seconds in.
// Works with split-text handles, which can't live inside a GSAP timeline
// because they rebuild themselves on re-split.
export function sequence(parts, { gsap }) {
  let calls = [];
  const clear = () => {
    calls.forEach((c) => c.kill());
    calls = [];
  };
  return {
    play() {
      clear();
      parts.forEach((p) => calls.push(gsap.delayedCall(p.at, () => p.anim.play())));
    },
    pause(time) {
      clear();
      parts.forEach((p) => p.anim.pause(time));
    },
    finish() {
      clear();
      parts.forEach((p) => finish(p.anim));
    },
  };
}

/* --------------------------------------------------------------------------
   Split text
   --------------------------------------------------------------------------
   We re-split ourselves rather than use SplitText's autoSplit, for two reasons:

   1. A re-split must never freeze a reveal that's playing. The new animation
      picks up where the old one was and carries on.
   2. Responsive headings often use <br>s that CSS hides at some sizes.
      SplitText breaks at every <br> regardless, so before each split we put
      the original markup back and drop the <br>s that are hidden right now.
      Crossing a breakpoint re-splits with the right ones.
   -------------------------------------------------------------------------- */

function stripHiddenBreaks(el) {
  el.querySelectorAll("br").forEach((br) => {
    if (getComputedStyle(br).display === "none") br.remove();
  });
}

export function splitAnimation(target, config, build, { SplitText }, ctx) {
  const els = Array.isArray(target) ? target : [target];
  const originals = els.map((e) => e.innerHTML);

  let split = null;
  let current = null;
  let played = false;
  let width = els[0].offsetWidth;

  const make = () =>
    ctx.add(() => {
      const progress = current ? current.progress() : 0;
      const wasPlaying = Boolean(current?.isActive());

      current?.kill();
      split?.revert();
      els.forEach((e, i) => {
        e.innerHTML = originals[i];
        stripHiddenBreaks(e);
      });

      split = SplitText.create(els, config);
      current = build(split);

      if (!played) current.pause(0);
      else if (wasPlaying) current.progress(progress).play();
      else current.progress(1).pause();
    });

  make();

  // Re-split when the width changes or late fonts land.
  let timer = null;
  const onResize = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const w = els[0].offsetWidth;
      if (w !== width) {
        width = w;
        make();
      }
    }, 200);
  };
  const onFonts = () => make();

  window.addEventListener("resize", onResize);
  document.fonts?.addEventListener("loadingdone", onFonts);
  ctx.add(() => () => {
    clearTimeout(timer);
    window.removeEventListener("resize", onResize);
    document.fonts?.removeEventListener("loadingdone", onFonts);
  });

  return {
    play() {
      played = true;
      current.play();
    },
    pause(time) {
      played = false;
      current.pause(time);
    },
    finish() {
      played = true;
      current.progress(1).pause();
    },
  };
}
