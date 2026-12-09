// data-motion="words"  → headings: words rise behind line masks
// data-motion="lines"  → paragraphs: lines rise behind their masks
// Splitting is handled here, no separate data-split attribute. Text re-splits
// on resize and the animation is rebuilt with it.

const BLOCKS = new Set(["P", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "BLOCKQUOTE"]);

// Rich text (several paragraphs in one block) splits each child, so nested
// links and emphasis survive and lines break per paragraph.
function splitTarget(el) {
  const kids = [...el.children];
  return kids.length && kids.every((k) => BLOCKS.has(k.tagName)) ? kids : el;
}

export function words(el, m) {
  return m.split(
    el,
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

export function lines(el, m) {
  return m.split(
    splitTarget(el),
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
