import { listen, PANEL_SHOWN, reducedMotion } from "./shared.js";

// Radio-driven tabs: slides the active pill and fades the newly shown panel up.
export function startTabs(list) {
  const pill = list.querySelector(".sxt-pill");
  const labelOf = (radio) => (radio?.nextElementSibling?.tagName === "LABEL" ? radio.nextElementSibling : null);
  const active = () => labelOf([...list.querySelectorAll("input[type=radio]")].find((r) => r.checked));
  const animations = new Set();
  let settled = { left: -1, width: 0 };
  let timer;
  let raf = 0;

  const setPill = (x, scale, width) => {
    pill.style.setProperty("--sxt-x", `${x}px`);
    pill.style.setProperty("--sxt-s", String(scale));
    if (width !== undefined) pill.style.setProperty("--sxt-w", `${width}px`);
  };
  // Snap the pill to its real width with transitions off (data-pill-live turns them on).
  const settle = () => {
    clearTimeout(timer);
    timer = undefined;
    const label = active();
    if (!pill || !label?.offsetWidth) return;
    list.removeAttribute("data-pill-live");
    settled = { left: label.offsetLeft, width: label.offsetWidth };
    setPill(settled.left, 1, settled.width);
    list.setAttribute("data-pill", "");
    void pill.offsetWidth;
    list.setAttribute("data-pill-live", "");
  };
  const slide = (label) => {
    if (!pill) return;
    if (reducedMotion().matches || !list.hasAttribute("data-pill") || !settled.width) return settle();
    setPill(label.offsetLeft, label.offsetWidth ? label.offsetWidth / settled.width : 1);
    clearTimeout(timer);
    timer = setTimeout(settle, 600);
  };
  const fadeUp = (el) => {
    if (!el || reducedMotion().matches) return;
    const animation = el.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    animations.add(animation);
    animation.addEventListener("finish", () => animations.delete(animation));
  };

  const offs = [
    listen(list, "change", (e) => {
      const radio = e.target;
      if (radio.type !== "radio" || !radio.checked) return;
      const label = labelOf(radio);
      if (label) {
        slide(label);
        if (list.scrollWidth > list.clientWidth) {
          const x = label.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
          list.scrollTo({
            left: x - (list.clientWidth - label.offsetWidth) / 2,
            behavior: reducedMotion().matches ? "auto" : "smooth",
          });
        }
      }
      const panel = document.getElementById(radio.getAttribute("aria-controls"));
      if (!panel?.querySelector(":scope > [data-own-fade]")) fadeUp(panel);
      panel?.dispatchEvent(new CustomEvent(PANEL_SHOWN, { bubbles: true }));
    }),
    listen(window, "resize", () => {
      raf ||= requestAnimationFrame(() => {
        raf = 0;
        if (timer === undefined) settle();
      });
    }),
  ];
  if (pill) offs.push(listen(pill, "transitionend", (e) => e.target === pill && settle()));

  settle();
  let alive = true;
  document.fonts.ready.then(() => alive && settle());
  return () => {
    alive = false;
    offs.forEach((off) => off());
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    animations.forEach((a) => a.cancel());
    list.removeAttribute("data-pill");
    list.removeAttribute("data-pill-live");
    for (const p of ["--sxt-x", "--sxt-w", "--sxt-s"]) pill?.style.removeProperty(p);
  };
}
