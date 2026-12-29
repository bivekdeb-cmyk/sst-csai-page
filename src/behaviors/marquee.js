import { motionGate } from "./shared.js";

export function startMarquee(el) {
  const stop = motionGate(el, (run) => el.toggleAttribute("data-run", run));
  return () => {
    stop();
    el.removeAttribute("data-run");
  };
}
