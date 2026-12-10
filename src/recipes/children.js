// Group reveals: lists, grids, card rows, FAQ items, logo rows.
// Animate [data-motion-target] descendants if there are any, otherwise the
// element's direct children.
//
// Direction (MOTION.md: staggers can be directional):
//   data-motion-from="start | end | center | edges | random"   default start

export function targetsOf(el) {
  const marked = el.querySelectorAll("[data-motion-target]");
  return marked.length ? [...marked] : [...el.children];
}

const staggerFrom = (el, m) => m.attr(el, "from", "start");

// data-motion="children-fade"
export function childrenFade(el, m) {
  return m.gsap.from(targetsOf(el), {
    opacity: 0,
    duration: m.option("duration", "duration", "xl"),
    ease: m.option("ease", "ease", "out"),
    stagger: { each: m.option("stagger", "stagger", "tight"), from: staggerFrom(el, m) },
    paused: true,
  });
}

// data-motion="children-slide-up"
// Each target should sit in its own overflow: hidden wrapper for a masked rise.
export function childrenSlideUp(el, m) {
  return m.gsap.from(targetsOf(el), {
    yPercent: 112,
    duration: m.option("duration", "duration", "xxl"),
    ease: m.option("ease", "ease", "out"),
    // Total spread, not per item, so long and short lists finish together.
    stagger: { amount: m.option("stagger", "stagger", 0.625), from: staggerFrom(el, m) },
    paused: true,
  });
}

// data-motion="children-clip"
// Cards uncovered by a mask growing from one edge, staggered.
//   data-motion-edge="bottom | top | left | right"   the edge it grows from, default bottom
const FROM_EDGE = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

export function childrenClip(el, m) {
  const edge = FROM_EDGE[m.attr(el, "edge", "bottom")] || FROM_EDGE.bottom;
  return m.gsap.fromTo(
    targetsOf(el),
    { clipPath: edge },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: m.option("duration", "duration", "lg"),
      ease: m.option("ease", "ease", "out"),
      stagger: { each: m.option("stagger", "stagger", "loose"), from: staggerFrom(el, m) },
      paused: true,
    }
  );
}
