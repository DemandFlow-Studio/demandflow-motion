// data-motion="image-reveal"
// The mask slides in one way while the image inside slides the other, so the
// picture looks still while it's uncovered.
//
// Markup: the element clips (overflow: hidden); its first child is the moving
// mask (or mark one [data-motion-mask]); the img/video is inside the mask.
//
//   <div data-motion="image-reveal" style="overflow:hidden">
//     <div><img …></div>
//   </div>
//
//   data-motion-edge="bottom | top | left | right"   where it enters from, default bottom
export default function imageReveal(el, m) {
  const mask = el.querySelector("[data-motion-mask]") || el.firstElementChild;
  const media = mask?.querySelector("img, video, [data-motion-target]");
  if (!mask) return null;

  const edge = m.attr(el, "edge", "bottom");
  const prop = edge === "left" || edge === "right" ? "xPercent" : "yPercent";
  const sign = edge === "bottom" || edge === "right" ? 1 : -1;
  const vars = {
    duration: m.option("duration", "duration", "lg"),
    ease: m.option("ease", "ease", "out"),
  };

  const tl = m.gsap.timeline({ paused: true });
  tl.from(mask, { [prop]: 100 * sign, ...vars });
  if (media && media !== mask) tl.from(media, { [prop]: -100 * sign, ...vars }, 0);
  return tl;
}
