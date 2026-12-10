// data-motion="clip-scale"
// Media is wiped into view while the image inside settles from a slight zoom.
// Scales [data-motion-target] if present, otherwise the first img/video.
export default function clipScale(el, m) {
  const inner = el.querySelector("[data-motion-target]") || el.querySelector("img, video");
  const tl = m.gsap.timeline({ paused: true });

  tl.from(el, {
    clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
    duration: m.option("duration", "duration", "lg"),
    ease: m.option("ease", "ease", "out"),
  });

  if (inner) {
    tl.from(inner, { scale: 1.25, duration: m.tokens.duration.xl, ease: m.option("ease", "ease", "out") }, 0);
  }

  return tl;
}
