// data-motion="fade"
// Opacity only. For anything that should appear without moving.
export default function fade(el, m) {
  return m.gsap.from(el, {
    opacity: 0,
    duration: m.option("duration", "duration", "xl"),
    ease: m.option("ease", "ease", "out"),
    paused: true,
  });
}
