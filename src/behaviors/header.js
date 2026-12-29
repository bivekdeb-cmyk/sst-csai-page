import { listen, reducedMotion } from "./shared.js";

const IST_OFFSET_MS = 19800000;
const istDay = (ms) => new Date(ms + IST_OFFSET_MS).toISOString().slice(0, 10);

// Rafs a callback, at most once per frame.
function perFrame(fn) {
  let raf = 0;
  const run = () => {
    raf ||= requestAnimationFrame(() => {
      raf = 0;
      fn();
    });
  };
  run.cancel = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  return run;
}

function countdown(bar) {
  const deadline = Date.parse(bar.querySelector("time")?.dateTime);
  const units = [...bar.querySelectorAll("[data-sx-unit]")];
  if (Number.isNaN(deadline) || units.length !== 4) return () => {};
  const reduce = reducedMotion();
  let timer = 0;

  const paint = () => {
    const now = Date.now();
    const left = deadline - now;
    const values =
      left <= 0
        ? [0, 0, 0, 0]
        : [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60, Math.floor(left / 1e3) % 60];
    units.forEach((el, i) => {
      const text = String(values[i]).padStart(2, "0");
      if (el.textContent !== text) el.textContent = text;
    });
    bar.dataset.state = left <= 0 ? "past" : istDay(now) === istDay(deadline - 1) ? "last_day" : "days";
    return left > 0;
  };
  const start = () => {
    clearTimeout(timer);
    if (!paint() || reduce.matches || document.hidden) return;
    const tick = () => {
      timer = setTimeout(() => paint() && tick(), 1000 - (Date.now() % 1000) || 1000);
    };
    tick();
  };
  start();
  const offs = [
    listen(document, "visibilitychange", () => (document.hidden ? clearTimeout(timer) : start())),
    listen(reduce, "change", start),
  ];
  return () => {
    clearTimeout(timer);
    offs.forEach((off) => off());
  };
}

// Publishes the bar's height as --hf-bar for the hero and sticky offsets.
function barHeight(bar) {
  const root = document.documentElement;
  const observer = new ResizeObserver(() =>
    root.style.setProperty("--hf-bar", `${Math.round(bar.getBoundingClientRect().height)}px`),
  );
  observer.observe(bar);
  return () => {
    observer.disconnect();
    root.style.removeProperty("--hf-bar");
  };
}

// The header takes the light or dark theme of the section beneath it.
function matchSectionTone(header) {
  const update = () => {
    const top = Math.max(0, header.getBoundingClientRect().bottom) + 1;
    let tone;
    for (let y = top; y < top + 320 && !tone; y += 16) {
      tone = document
        .elementsFromPoint(window.innerWidth / 2, y)
        .find((el) => !header.contains(el) && el.closest("[data-section-tone]"))
        ?.closest("[data-section-tone]")
        .getAttribute("data-section-tone");
    }
    if (tone) header.dataset.theme = tone === "dark" ? "dark" : "light";
  };
  const schedule = perFrame(update);
  update();
  const offs = [listen(window, "scroll", schedule, { passive: true }), listen(window, "resize", schedule)];
  return () => {
    schedule.cancel();
    offs.forEach((off) => off());
  };
}

function mobileMenu(header) {
  const menu = header.querySelector("details.sxn-menu");
  const button = menu?.querySelector("summary");
  if (!button) return () => {};
  const root = document.documentElement;
  const openLabel = button.getAttribute("aria-label") ?? "";
  const closeLabel = button.dataset.closeLabel || openLabel;
  const wide = matchMedia("(min-width: 1280px)");
  let overflow = "";
  const offs = [
    listen(menu, "toggle", () => {
      if (menu.open) {
        overflow = root.style.overflow;
        root.style.overflow = "hidden";
      } else root.style.overflow = overflow;
      header.toggleAttribute("data-open", menu.open);
      button.setAttribute("aria-label", menu.open ? closeLabel : openLabel);
    }),
    listen(window, "keydown", (e) => {
      if (e.key !== "Escape" || !menu.open) return;
      menu.open = false;
      button.focus();
    }),
    listen(wide, "change", () => {
      if (wide.matches) menu.open = false;
    }),
  ];
  const panel = menu.querySelector(".sxn-mobile");
  if (panel) offs.push(listen(panel, "click", (e) => e.target.closest("a") && (menu.open = false)));
  return () => {
    offs.forEach((off) => off());
    if (menu.open) root.style.overflow = overflow;
  };
}

// On phones the header hides on scroll down and returns on scroll up.
function hideOnScroll(header) {
  const root = document.documentElement;
  const phone = matchMedia("(width < 672px)");
  let y = window.scrollY;
  let offScroll = null;
  const update = perFrame(() => {
    const delta = window.scrollY - y;
    if (Math.abs(delta) < 6) return;
    y = window.scrollY;
    root.toggleAttribute("data-nav-hidden", !header.hasAttribute("data-open") && delta > 0 && y > 0.6 * window.innerHeight);
  });
  const reset = () => {
    offScroll?.();
    update.cancel();
    y = window.scrollY;
    root.removeAttribute("data-nav-hidden");
    offScroll = phone.matches ? listen(window, "scroll", update, { passive: true }) : null;
  };
  reset();
  const offChange = listen(phone, "change", reset);
  return () => {
    offChange();
    offScroll?.();
    update.cancel();
    root.removeAttribute("data-nav-hidden");
  };
}

// Marks the section in view in the second deck on phones and tablets.
function markSection(header) {
  const list = header.querySelector(".sxn-sections ul");
  const links = [...(list?.querySelectorAll("a") ?? [])];
  const targets = links.map((link) => document.querySelector(link.hash));
  let current = null;
  const update = perFrame(() => {
    if (!list.clientWidth) return;
    const line = window.innerHeight / 3;
    let next = null;
    let nearest = -Infinity;
    targets.forEach((target, i) => {
      const top = target?.getBoundingClientRect().top ?? Infinity;
      if (top <= line && top > nearest) [nearest, next] = [top, links[i]];
    });
    if (next === current) return;
    current?.removeAttribute("aria-current");
    next?.setAttribute("aria-current", "true");
    current = next;
    if (next) list.scrollTo({ left: next.offsetLeft - 16, behavior: "smooth" });
  });
  update();
  const offs = [listen(window, "scroll", update, { passive: true }), listen(window, "resize", update)];
  return () => {
    update.cancel();
    offs.forEach((off) => off());
  };
}

export function startHeader(header) {
  const stops = [matchSectionTone(header), mobileMenu(header), hideOnScroll(header), markSection(header)];
  const bar = document.querySelector("[data-sx-deadline]");
  if (bar) stops.push(countdown(bar), barHeight(bar));
  document.documentElement.setAttribute("data-sx-chrome", "");
  return () => {
    stops.forEach((stop) => stop());
    document.documentElement.removeAttribute("data-sx-chrome");
  };
}
