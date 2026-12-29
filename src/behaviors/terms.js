import { isPlainClick, listen, reducedMotion } from "./shared.js";

// Term chips above the curriculum carousel: click to scroll to a term, highlight follows the scroll.
export function startTerms(nav) {
  const track = nav.parentElement?.querySelector(":scope > .sxcr-track");
  const chips = [...nav.querySelectorAll("a.sxcr-term")];
  const cards = track ? [...track.children] : [];
  if (!chips.length || chips.length !== cards.length) return null;

  const behavior = () => (reducedMotion().matches ? "auto" : "smooth");
  const padding = () => parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
  let current = -1;
  let raf = 0;
  const mark = (index) =>
    chips.forEach((chip, i) =>
      i === index ? chip.setAttribute("aria-current", "true") : chip.removeAttribute("aria-current"),
    );

  const update = () => {
    raf = 0;
    if (!track.clientWidth) return;
    const start = track.getBoundingClientRect().left + padding();
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const offsets = cards.map((card) => Math.abs(card.getBoundingClientRect().left - start));
    const next = atEnd ? cards.length - 1 : offsets.indexOf(Math.min(...offsets));
    if (next === current) return;
    current = next;
    mark(next);
    if (!nav.clientWidth) return;
    const chip = chips[next].getBoundingClientRect();
    const left = nav.scrollLeft + chip.left - nav.getBoundingClientRect().left - (nav.clientWidth - chip.width) / 2;
    nav.scrollTo({ left, behavior: behavior() });
  };
  const schedule = () => {
    raf ||= requestAnimationFrame(update);
  };

  const offs = [
    listen(track, "scroll", schedule, { passive: true }),
    listen(window, "resize", schedule, { passive: true }),
    listen(nav, "click", (e) => {
      const card = cards[chips.indexOf(e.target.closest("a.sxcr-term"))];
      if (!card || !isPlainClick(e)) return;
      e.preventDefault();
      const left =
        track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left - padding();
      track.scrollTo({ left, behavior: behavior() });
    }),
  ];
  update();
  return () => {
    offs.forEach((off) => off());
    cancelAnimationFrame(raf);
    mark(0);
  };
}
