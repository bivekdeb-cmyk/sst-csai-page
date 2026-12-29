import { reducedMotion } from "./shared.js";

// Logo grid cascades in the first time it scrolls into view.
export function startLogoWall(el) {
  const grid = el.querySelector(".sxlw-grid");
  if (!grid) return null;
  if (reducedMotion().matches) {
    el.setAttribute("data-in", "");
    return null;
  }
  let first = true;
  const observer = new IntersectionObserver(
    (entries) => {
      const last = entries[entries.length - 1];
      if (first && !last.isIntersecting) el.setAttribute("data-cascade", "");
      else if (last.isIntersecting) {
        el.setAttribute("data-in", "");
        observer.disconnect();
      }
      first = false;
    },
    { root: document, threshold: 0.25 },
  );
  observer.observe(grid);
  return () => {
    observer.disconnect();
    if (!el.hasAttribute("data-in")) el.removeAttribute("data-cascade");
  };
}
