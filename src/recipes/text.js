// data-motion="words"  → headings: words rise behind line masks
// data-motion="lines"  → paragraphs: lines rise behind their masks
// Splitting is handled for you (see splitAnimation in core/play.js): no
// separate data-split attribute, re-splits on resize and at breakpoints.

const BLOCKS = new Set(["P", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "BLOCKQUOTE"]);

// Rich text (several paragraphs in one block) splits each child, so nested
// links and emphasis survive and lines break per paragraph.
export function splitTarget(el) {
  const kids = [...el.children];
  return kids.length && kids.every((k) => BLOCKS.has(k.tagName)) ? kids : el;
}

// Word reveal on any element(s). Used by `words` and `intro`.
export function revealWords(target, m) {
  return m.split(
    target,
    { type: "words, lines", mask: "lines", wordsClass: "word", linesClass: "line" },
    (self) =>
      m.gsap.from(self.words, {
        yPercent: 115,
        duration: m.option("duration", "duration", "md"),
        ease: m.option("ease", "ease", "out"),
        stagger: m.option("stagger", "stagger", "tight"),
      })
  );
}

// Line reveal on any element(s). Used by `lines` and `intro`.
export function revealLines(target, m) {
  return m.split(
    target,
    { type: "lines", mask: "lines", linesClass: "line" },
    (self) =>
      m.gsap.from(self.lines, {
        yPercent: 112,
        duration: m.option("duration", "duration", "lg"),
        ease: m.option("ease", "ease", "out"),
        stagger: m.option("stagger", "stagger", "tight"),
      })
  );
}

export const words = (el, m) => revealWords(el, m);
export const lines = (el, m) => revealLines(splitTarget(el), m);
