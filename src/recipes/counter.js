// data-motion="counter"
// Counts up to the number already written in the element, keeping its
// formatting: "R1,250+" counts 0 → 1250 and renders as "R1,250+".
export default function counter(el, m) {
  const original = el.textContent;
  const match = original.match(/-?[\d,]*\.?\d+/);
  if (!match) return null;

  const [numText] = match;
  const target = parseFloat(numText.replace(/,/g, ""));
  const decimals = (numText.split(".")[1] || "").length;
  const useCommas = numText.includes(",");
  const before = original.slice(0, match.index);
  const after = original.slice(match.index + numText.length);

  const format = (n) => {
    const fixed = n.toFixed(decimals);
    return useCommas ? Number(fixed).toLocaleString("en-US", { minimumFractionDigits: decimals }) : fixed;
  };

  const state = { value: 0 };
  el.textContent = before + format(0) + after; // start at zero, not the final figure
  return m.gsap.to(state, {
    value: target,
    duration: m.option("duration", "duration", "xl"),
    ease: m.option("ease", "ease", "soft"),
    paused: true,
    onStart: () => (el.textContent = before + format(0) + after),
    onUpdate: () => (el.textContent = before + format(state.value) + after),
    onComplete: () => (el.textContent = original),
  });
}
