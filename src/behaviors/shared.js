// Fired on a tab panel when it becomes visible, so carousels inside can re-measure.
export const PANEL_SHOWN = "sx:panel-shown";

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)");

export const isPlainClick = (e) =>
  !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

// addEventListener that returns its own remover.
export function listen(target, type, handler, options) {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler, options);
}

// Calls onChange(true/false) as motion should run: on screen, tab visible, motion allowed.
export function motionGate(el, onChange, { threshold = 0 } = {}) {
  const reduce = reducedMotion();
  let onScreen = false;
  let running = false;
  const update = () => {
    const next = onScreen && !document.hidden && !reduce.matches;
    if (next !== running) {
      running = next;
      onChange(next);
    }
  };
  const observer = new IntersectionObserver(
    (entries) => {
      const last = entries[entries.length - 1];
      onScreen = last.isIntersecting && (!threshold || last.intersectionRatio >= threshold);
      update();
    },
    threshold ? { root: document, threshold: [0, threshold] } : { root: document },
  );
  observer.observe(el);
  const offs = [listen(document, "visibilitychange", update), listen(reduce, "change", update)];
  return () => {
    observer.disconnect();
    offs.forEach((off) => off());
    if (running) {
      running = false;
      onChange(false);
    }
  };
}
