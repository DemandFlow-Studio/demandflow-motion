// data-motion="intro"
// A section intro as one moment: eyebrow, heading, paragraph(s), then any
// [data-motion-target] (e.g. buttons). One trigger, so the parts never drift
// out of sync, and one attribute to add in Webflow.
//
//   heading:   the first h1–h6, or [data-motion-heading]
//   eyebrow:   [data-motion-eyebrow] (optional), fades in first
//   paragraph: every <p> outside the heading and eyebrow, revealed by line
//   extras:    [data-motion-target], fade in last
//
// Each part starts `offset.follow` seconds after the one before.
import { revealWords, revealLines } from "./text.js";

export default function intro(el, m) {
  const heading = el.querySelector("[data-motion-heading]") || el.querySelector("h1, h2, h3, h4, h5, h6");
  const eyebrow = el.querySelector("[data-motion-eyebrow]");
  const paragraphs = [...el.querySelectorAll("p")].filter(
    (p) => !heading?.contains(p) && !eyebrow?.contains(p) && !p.closest("[data-motion-target]")
  );
  const extras = [...el.querySelectorAll("[data-motion-target]")];

  const follow = m.option("follow", "offset", "follow");
  const parts = [];
  let at = 0;

  if (eyebrow) {
    parts.push({ at, anim: m.gsap.from(eyebrow, { opacity: 0, duration: m.tokens.duration.md, ease: m.tokens.ease.out, paused: true }) });
    at += follow;
  }
  if (heading) {
    parts.push({ at, anim: revealWords(heading, m) });
    at += follow;
  }
  if (paragraphs.length) {
    parts.push({ at, anim: revealLines(paragraphs, m) });
    at += follow;
  }
  if (extras.length) {
    parts.push({
      at,
      anim: m.gsap.from(extras, {
        opacity: 0,
        duration: m.tokens.duration.md,
        ease: m.tokens.ease.out,
        stagger: m.tokens.stagger.loose,
        paused: true,
      }),
    });
  }

  return parts.length ? m.sequence(parts) : null;
}
