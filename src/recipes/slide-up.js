// data-motion="slide-up"
// The element rises into place. Put it inside a parent with overflow: hidden
// so it's masked rather than floating up from nowhere.
export default function slideUp(el, m) {
  return m.gsap.from(el, {
    yPercent: 112,
    duration: m.option("duration", "duration", "md"),
    ease: m.option("ease", "ease", "out"),
    paused: true,
  });
}
