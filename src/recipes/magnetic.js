// data-motion="magnetic"
// The element (or its [data-motion-target]) leans toward the pointer while
// hovered and settles back on leave. A CTA moment, not for every button.
//
// Pointer devices only. Holds still while pressed (MOTION.md: never move what
// people are using).
//
//   data-motion-strength="0.3"   share of the pointer's offset it follows
export default function magnetic(el, m) {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return null;

  const target = el.querySelector("[data-motion-target]") || el;
  const strength = parseFloat(m.attr(el, "strength", "0.3")) || 0.3;
  const settle = { duration: m.tokens.duration.md, ease: m.tokens.ease.out };
  const xTo = m.gsap.quickTo(target, "x", settle);
  const yTo = m.gsap.quickTo(target, "y", settle);

  let rect = null;
  let pressed = false;

  const move = (e) => {
    if (pressed) return;
    rect ||= el.getBoundingClientRect();
    xTo((e.clientX - (rect.left + rect.width / 2)) * strength);
    yTo((e.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const leave = () => {
    rect = null;
    pressed = false;
    xTo(0);
    yTo(0);
  };
  const down = () => {
    pressed = true;
    // Stop exactly where it is.
    xTo(m.gsap.getProperty(target, "x"));
    yTo(m.gsap.getProperty(target, "y"));
  };
  const up = () => (pressed = false);
  const invalidate = () => (rect = null);

  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", leave);
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", up);
  window.addEventListener("scroll", invalidate, { passive: true });
  window.addEventListener("resize", invalidate);

  m.onCleanup(() => {
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerleave", leave);
    el.removeEventListener("pointerdown", down);
    el.removeEventListener("pointerup", up);
    el.removeEventListener("pointercancel", up);
    window.removeEventListener("scroll", invalidate);
    window.removeEventListener("resize", invalidate);
  });

  return null; // runs on pointer, not on load or scroll
}
