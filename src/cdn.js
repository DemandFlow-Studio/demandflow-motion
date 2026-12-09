// Entry for the CDN build (dist/v1/motion.js). Starts on its own once the
// DOM is ready. Add data-motion-manual to <html> to call dfMotion.init() yourself.
import { init, destroy, recipes } from "./index.js";

window.dfMotion = { init, destroy, recipes };

if (!document.documentElement.hasAttribute("data-motion-manual")) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => init());
  } else {
    init();
  }
}
