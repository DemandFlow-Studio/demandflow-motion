// data-motion="sheen"
// A soft band of light passes across the element once as it comes into view
// (and again when it replays). For a CTA button or band.
//
//   data-motion-color="rgba(255,255,255,0.35)"   the light's colour
export default function sheen(el, m) {
  const color = m.attr(el, "color", "rgba(255,255,255,0.35)");

  const hadStaticPosition = getComputedStyle(el).position === "static";
  if (hadStaticPosition) el.style.position = "relative";

  // Its own clipping layer, so the element's overflow is never changed.
  const layer = document.createElement("span");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, {
    position: "absolute",
    inset: "0",
    overflow: "hidden",
    borderRadius: "inherit",
    pointerEvents: "none",
  });

  const light = document.createElement("span");
  Object.assign(light.style, {
    position: "absolute",
    top: "0",
    bottom: "0",
    left: "0",
    width: "60%",
    background: `linear-gradient(100deg, transparent, ${color}, transparent)`,
  });

  layer.append(light);
  el.append(layer);

  m.onCleanup(() => {
    layer.remove();
    if (hadStaticPosition) el.style.position = "";
  });

  return m.gsap.fromTo(
    light,
    { xPercent: -110 },
    {
      xPercent: 180,
      duration: m.option("duration", "duration", "xxl"),
      ease: m.option("ease", "ease", "inOut"),
      paused: true,
    }
  );
}
