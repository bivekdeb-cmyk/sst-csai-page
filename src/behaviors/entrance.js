import { reducedMotion } from "./shared.js";

const SECTION = '[data-sx-ctl="entrance"]';
const CARD = '[data-sx-enter="card"]';
const STATE = "data-sx-enter-state";
const DELAY = "--sxe-d";
const STAGGER_MS = 80;

const overlapsX = (rect) => rect.left <= window.innerWidth && rect.right >= 0;
const isBelowFold = (rect) => rect.top >= 0.92 * window.innerHeight;

// Cards (or the whole section, when it has none) rise in as they reach the viewport, left to right.
export function startEntrance(section) {
  if (reducedMotion().matches) return null;
  const owned = (el) => el.parentElement?.closest(SECTION) === section;
  const all = [...section.querySelectorAll(CARD)].filter(owned);
  const cards = all.filter((el) => !all.some((other) => other !== el && other.contains(el)));

  const targets = cards.length
    ? cards.filter((el) => {
        const rect = el.getBoundingClientRect();
        return isBelowFold(rect) && overlapsX(rect);
      })
    : !section.querySelector(SECTION) && isBelowFold(section.getBoundingClientRect())
      ? [section]
      : [];
  targets.forEach((el) => el.setAttribute(STATE, "out"));

  const enter = new IntersectionObserver(
    (entries) => {
      const arriving = [];
      for (const { isIntersecting, target, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        enter.unobserve(target);
        if (target !== section && !overlapsX(boundingClientRect)) target.removeAttribute(STATE);
        else arriving.push({ target, left: boundingClientRect.left });
      }
      arriving
        .sort((a, b) => a.left - b.left)
        .forEach(({ target }, i) => {
          if (target !== section) target.style.setProperty(DELAY, `${STAGGER_MS * Math.min(i, 5)}ms`);
          target.setAttribute(STATE, "in");
        });
    },
    { root: document, rootMargin: "100000px 100000px -8% 100000px" },
  );
  targets.forEach((el) => enter.observe(el));

  // Touch devices have no hover, so arrow links play their hover state when mostly on screen.
  const links = matchMedia("(hover: none)").matches ? [...section.querySelectorAll(".sxa")].filter(owned) : [];
  const climb = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => e.target.toggleAttribute("data-climb", e.isIntersecting && e.intersectionRatio >= 0.6)),
    { root: document, threshold: 0.6 },
  );
  links.forEach((el) => climb.observe(el));

  return () => {
    enter.disconnect();
    climb.disconnect();
    targets.forEach((el) => {
      el.removeAttribute(STATE);
      el.style.removeProperty(DELAY);
    });
    links.forEach((el) => el.removeAttribute("data-climb"));
  };
}
