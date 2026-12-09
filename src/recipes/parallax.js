// data-motion="parallax"
// Scrubbed with scroll, so it manages its own ScrollTrigger and never "plays".
// Moves [data-motion-target] if present (best: media inside an overflow: hidden
// wrapper), otherwise the element itself.
//
//   data-motion-amount="20"            travel in % of the target, each way
//   data-motion-direction="horizontal" default vertical
//   data-motion-scrub="0.5"            smoothing in seconds; default 1:1
export default function parallax(el, m) {
  const target = el.querySelector("[data-motion-target]") || el;
  const amount = parseFloat(m.attr(el, "amount", "20"));
  const prop = m.attr(el, "direction") === "horizontal" ? "xPercent" : "yPercent";
  const scrubAttr = m.attr(el, "scrub");
  const scrub = scrubAttr && !Number.isNaN(parseFloat(scrubAttr)) ? parseFloat(scrubAttr) : true;

  m.gsap.fromTo(
    target,
    { [prop]: amount },
    {
      [prop]: -amount,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        // clamp() stops elements already on screen at load from starting mid-travel
        start: "clamp(top bottom)",
        end: "clamp(bottom top)",
        scrub,
      },
    }
  );

  return null; // self-managed
}
