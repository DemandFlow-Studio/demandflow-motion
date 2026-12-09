// data-motion="children-fade" and data-motion="children-slide-up"
// Staggers a list, grid or card row. Animates [data-motion-target] descendants
// if there are any, otherwise the element's direct children.

function targetsOf(el) {
  const marked = el.querySelectorAll("[data-motion-target]");
  return marked.length ? [...marked] : [...el.children];
}

export function childrenFade(el, m) {
  return m.gsap.from(targetsOf(el), {
    opacity: 0,
    duration: m.option("duration", "duration", "xl"),
    ease: m.option("ease", "ease", "out"),
    stagger: m.option("stagger", "stagger", "tight"),
    paused: true,
  });
}

// Each child should sit in its own overflow: hidden wrapper for a masked rise.
export function childrenSlideUp(el, m) {
  return m.gsap.from(targetsOf(el), {
    yPercent: 112,
    duration: m.option("duration", "duration", "xxl"),
    ease: m.option("ease", "ease", "out"),
    // Total spread, not per item, so long and short lists finish together.
    stagger: { amount: m.option("stagger", "stagger", 0.625) },
    paused: true,
  });
}
