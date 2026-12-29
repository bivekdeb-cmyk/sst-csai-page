import { listen, PANEL_SHOWN, reducedMotion } from "./shared.js";

const dotGap = (count) => (count > 10 ? 6 : count > 7 ? 8 : 12);
const SINGLE = { count: 1, step: 0 };

function measure(track) {
  if (!track.clientWidth) return SINGLE;
  const css = getComputedStyle(track);
  if (css.flexDirection === "column") return SINGLE;
  const rows =
    (css.display === "grid" && css.gridTemplateRows !== "none" && css.gridTemplateRows.split(" ").filter(Boolean).length) || 1;
  const cardWidth = track.firstElementChild?.offsetWidth ?? 0;
  const gap = parseFloat(css.columnGap) || 0;
  const padStart = parseFloat(css.paddingLeft) || 0;
  const view = Math.min(track.clientWidth, window.innerWidth);
  const columns = Math.max(1, Math.ceil(track.children.length / rows));
  const stride = cardWidth + gap;
  const perView = Math.min(cardWidth > 0 ? Math.max(1, Math.floor((view - padStart + gap) / stride + 0.02)) : 1, columns);
  return { count: Math.max(1, Math.ceil(columns / perView)), step: cardWidth > 0 ? +(stride * perView).toFixed(3) : 0 };
}

// Card carousel: native scrolling plus arrows and page dots.
export function startRow(row) {
  const track = row.querySelector(".sxcr-track");
  const nav = row.querySelector(".sxcn");
  const dots = row.querySelector(".sxcn-dots");
  const prev = row.querySelector(".sxcn-arrow[data-side=prev]");
  const next = row.querySelector(".sxcn-arrow[data-side=next]");
  if (!track || !nav || !dots || !prev || !next) return null;

  const what = nav.dataset.what || "cards";
  const label = what[0].toUpperCase() + what.slice(1);
  const reduce = reducedMotion();
  let layout = { count: 1, step: 0 };
  let index = 0;
  let atEnd = false;
  let pending = null; // page we are smooth-scrolling to
  let raf = 0;

  const render = () => {
    const paged = layout.count >= 2;
    prev.hidden = next.hidden = dots.hidden = !paged;
    if (!paged) return;
    [...dots.children].forEach((dot, i) => {
      const active = i === index;
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
      const fill = dot.querySelector(".sxcn-fill");
      if (active && !fill) {
        const span = document.createElement("span");
        span.className = "sxcn-fill";
        dot.append(span);
      } else if (!active) fill?.remove();
    });
    prev.disabled = index === 0;
    next.disabled = atEnd || index >= layout.count - 1;
  };

  const buildDots = (count) => {
    dots.replaceChildren(
      ...Array.from({ length: count }, (_, i) => {
        const dot = document.createElement("button");
        const name = `${label} ${i + 1} of ${count}`;
        dot.type = "button";
        dot.className = "sxcn-dot gtm-track-element";
        dot.setAttribute("aria-label", name);
        dot.setAttribute("data-click-type", "carousel_dot");
        dot.setAttribute("data-click-text", name);
        dot.dataset.index = String(i);
        return dot;
      }),
    );
    nav.style.setProperty("--cn-gap", `${dotGap(count)}px`);
  };

  const update = () => {
    raf = 0;
    layout = measure(track);
    const wanted = layout.count >= 2 ? layout.count : 0;
    if (dots.children.length !== wanted) wanted ? buildDots(wanted) : dots.replaceChildren();
    const maxScroll = track.scrollWidth - track.clientWidth;
    atEnd = track.scrollLeft >= maxScroll - 1;
    const last = layout.count - 1;
    const seen = !layout.step || last < 1 ? 0 : atEnd ? last : Math.min(last, Math.max(0, Math.round(track.scrollLeft / layout.step)));
    if (pending && seen !== pending.index && !atEnd && performance.now() < pending.until) index = pending.index;
    else {
      index = pending && atEnd ? pending.index : seen;
      pending = null;
    }
    index = Math.min(index, last);
    render();
  };
  const schedule = () => {
    raf ||= requestAnimationFrame(update);
  };
  const goTo = (page) => {
    index = Math.max(0, Math.min(layout.count - 1, page));
    pending = { index, until: performance.now() + 1100 };
    render();
    track.scrollTo({ left: index * layout.step, behavior: reduce.matches ? "auto" : "smooth" });
  };

  // A vertical wheel over the track scrolls the page, not the carousel.
  let wheelY = 0;
  let wheelRaf = 0;
  const onWheel = (e) => {
    if (e.ctrlKey || e.deltaX === 0 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    e.preventDefault();
    wheelY += e.deltaMode === 1 ? 16 * e.deltaY : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
    wheelRaf ||= requestAnimationFrame(() => {
      wheelRaf = 0;
      window.scrollBy(0, wheelY);
      wheelY = 0;
    });
  };

  const offs = [
    listen(track, "wheel", onWheel, { passive: false }),
    listen(track, "scroll", schedule, { passive: true }),
    listen(window, "resize", schedule),
    listen(document, PANEL_SHOWN, (e) => e.target.contains?.(row) && schedule()),
    listen(dots, "click", (e) => {
      const dot = e.target.closest(".sxcn-dot");
      if (dot) goTo(Number(dot.dataset.index) || 0);
    }),
    listen(prev, "click", () => goTo(index - 1)),
    listen(next, "click", () => goTo(index + 1)),
  ];
  schedule();
  return () => {
    offs.forEach((off) => off());
    cancelAnimationFrame(raf);
    cancelAnimationFrame(wheelRaf);
    dots.replaceChildren();
    prev.hidden = next.hidden = dots.hidden = true;
  };
}
