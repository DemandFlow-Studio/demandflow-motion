/* ==========================================================================
   When animations play
   --------------------------------------------------------------------------
   Recipes only build a paused animation. These helpers decide when it runs,
   so every recipe gets the same load and scroll behaviour.
   ========================================================================== */

// Plays once after load, after the site's loadDelay plus the element's own delay.
export function playOnLoad(animation, delay, { gsap }) {
  gsap.delayedCall(delay, () => animation.play());
}

// Plays when the element crosses `start`. Resets once the element is fully back
// below the fold, so it replays on the next scroll down (MOTION.md: reveals replay)
// without ever resetting while it's still visible.
export function playOnScroll(el, animation, start, { ScrollTrigger }) {
  ScrollTrigger.create({ trigger: el, start, onEnter: () => animation.play() });
  ScrollTrigger.create({ trigger: el, start: "top bottom", onLeaveBack: () => animation.pause(0) });
}

// Wraps SplitText so the animation is rebuilt on every re-split (resize, late
// fonts) and keeps whether it has already played. Returns a play/pause handle
// the helpers above can drive like a normal tween.
export function splitAnimation(target, config, build, { SplitText }) {
  let current = null;
  let played = false;

  SplitText.create(target, {
    ...config,
    autoSplit: true,
    onSplit(self) {
      current = build(self);
      current.pause(played ? current.duration() : 0);
      return current; // SplitText reverts this before the next split
    },
  });

  return {
    play() {
      played = true;
      current?.play();
    },
    pause(time) {
      played = false;
      current?.pause(time);
    },
  };
}
