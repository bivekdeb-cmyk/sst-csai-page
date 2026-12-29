import { listen, motionGate, PANEL_SHOWN } from "./shared.js";

// Pinned scroll scene: a full-bleed photo shrinks into its slot in the mosaic while tiles close in.
const ALLOWED =
  "(scripting: enabled) and (min-width: 1056px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
const EASE_MS = 0.35;
const TILE_SPREAD = 0.28;
const HEAD_RISE = 12;

const clamp01 = (x) => Math.min(1, Math.max(0, x));

function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const X = (t) => ((ax * t + bx) * t + cx) * t;
  const Y = (t) => ((ay * t + by) * t + cy) * t;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let t = x;
    for (let i = 0; i < 40 && Math.abs(X(t) - x) > 1e-7; i++) {
      if (X(t) < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return Y(t);
  };
}
const easeClose = bezier(0.4, 0.14, 0.3, 1);
const easeHead = bezier(0, 0, 0.3, 1);

const translateOf = (el) => {
  const value = getComputedStyle(el).translate;
  if (!value || value === "none") return [0, 0];
  const [x = "0", y = "0"] = value.split(" ");
  return [parseFloat(x) || 0, parseFloat(y) || 0];
};
// Rect without any entrance offset still in flight.
const restingRect = (el) => {
  const rect = el.getBoundingClientRect();
  const [x, y] = translateOf(el);
  return new DOMRect(rect.x - x, rect.y - y, rect.width, rect.height);
};
const ancestorShiftY = (el) => {
  let shift = 0;
  for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
    const { transform } = getComputedStyle(p);
    if (transform && transform !== "none") shift += new DOMMatrixReadOnly(transform).m42;
    shift += translateOf(p)[1];
  }
  return shift;
};

function collectParts(stage) {
  const mosaic = [...stage.querySelectorAll(".sxmo")].find((el) => el.offsetWidth > 0);
  const hero = mosaic?.querySelector(".sxmo-hero");
  const slot = mosaic?.querySelector(".sxmo-slot");
  if (!hero || !slot) return null;
  const frame = stage.querySelector(".sxs-frame") ?? stage;
  const body = frame.querySelector(":scope > .sxs-tabbed") ?? frame;
  const panel = mosaic.parentElement.matches(".sxt-panel") ? mosaic.parentElement.getAttribute("data-panel") : null;
  return {
    mosaic,
    hero,
    slot,
    still: panel !== null && panel !== "1", // only the first tab's photo animates
    photo: hero.querySelector(":scope > img, :scope > .sxmo-ph"),
    tiles: [...mosaic.querySelectorAll(".sxmo-tile[data-area]")],
    heads: [...body.querySelectorAll(":scope > .sxs-headrow"), ...body.querySelectorAll(":scope > .sxs-body > *")].filter(
      (el) => !el.contains(mosaic) && !el.closest(".sxmo") && el.tagName !== "STYLE",
    ),
    overlays: [...mosaic.querySelectorAll("[data-sx-mo-overlay]")],
  };
}

function clearStyles({ hero, photo, tiles, heads, overlays }) {
  hero.style.removeProperty("clip-path");
  for (const el of [photo, ...tiles, ...heads]) el?.style.removeProperty("transform");
  for (const el of [...heads, ...overlays]) el.style.removeProperty("opacity");
}

function runScene(section) {
  const stage = section.querySelector(".sxs-stage");
  if (!stage) return () => {};
  let parts = null;
  let geo = null;
  let page = { top: 0, height: 0, stick: 0 };
  let live = false;
  let progress = 0;
  let from = 0;
  let target = 0;
  let easeStart = 0;
  let lastFrame = 0;
  let raf = 0;
  let resizeRaf = 0;
  let near = false;
  let warmed = null;

  const measure = () => {
    if (parts) clearStyles(parts);
    parts = collectParts(stage);
    geo = null;
    if (!parts) return;
    const s = stage.getBoundingClientRect();
    const slot = parts.slot.getBoundingClientRect();
    const left = slot.left - s.left;
    const top = slot.top - s.top;
    const cx = left + slot.width / 2;
    const cy = top + slot.height / 2;
    geo = {
      top,
      left,
      right: s.right - slot.right,
      bottom: s.bottom - slot.bottom,
      dx: cx - s.width / 2,
      dy: cy - s.height / 2,
      scale: Math.min(1, 1.01 * Math.max(slot.width / s.width, slot.height / s.height)),
      radius: parseFloat(getComputedStyle(parts.tiles[0] ?? parts.slot).borderTopLeftRadius) || 0,
      offsets: parts.tiles.map(restingRect).map((r) => ({
        x: r.left - s.left + r.width / 2 - cx,
        y: r.top - s.top + r.height / 2 - cy,
      })),
    };
    const rect = section.getBoundingClientRect();
    page = {
      top: rect.top - ancestorShiftY(section) + window.scrollY,
      height: rect.height,
      stick: parseFloat(getComputedStyle(stage).top) || 0,
    };
  };

  const scrollProgress = () => {
    const start = page.top - page.stick;
    const end = page.top + page.height - window.innerHeight;
    return end <= start ? +(window.scrollY >= start) : clamp01((window.scrollY - start) / (end - start));
  };

  const paint = () => {
    if (!live || !geo) return;
    const closed = easeClose(clamp01(progress / 0.82));
    const head = easeHead(clamp01((progress - 0.41) / 0.328));
    const open = 1 - closed;
    if (parts.still) {
      parts.hero.style.removeProperty("clip-path");
      parts.photo?.style.removeProperty("transform");
    } else {
      const px = (v) => `${v * closed}px`;
      parts.hero.style.clipPath = `inset(${px(geo.top)} ${px(geo.right)} ${px(geo.bottom)} ${px(geo.left)} round ${px(geo.radius)})`;
      if (parts.photo)
        parts.photo.style.transform = `translate(${px(geo.dx)}, ${px(geo.dy)}) scale(${1 + (geo.scale - 1) * closed})`;
    }
    parts.tiles.forEach((tile, i) => {
      const { x, y } = geo.offsets[i];
      const k = TILE_SPREAD * open;
      tile.style.transform = `translate(${x * k}px, ${y * k}px) scale(${1 + k})`;
    });
    for (const el of parts.heads) {
      el.style.opacity = String(head);
      el.style.transform = `translateY(${(1 - head) * HEAD_RISE}px)`;
    }
    for (const el of parts.overlays) el.style.opacity = String(head);
  };

  // Eases toward the scroll position so wheel steps don't look jumpy.
  const frame = (now) => {
    raf = 0;
    const dt = lastFrame ? Math.min(now - lastFrame, 1000 / 60) : 1000 / 60;
    lastFrame = now;
    const wanted = scrollProgress();
    if (wanted !== target) {
      from = progress;
      target = wanted;
      easeStart = now - dt;
    }
    const t = (now - easeStart) / 1000;
    progress = t >= EASE_MS ? target : from + (target - from) * (1 - (1 - clamp01(t / EASE_MS)) ** 3);
    paint();
    if (progress !== target) raf = requestAnimationFrame(frame);
    else lastFrame = 0;
  };
  const onScroll = () => {
    raf ||= requestAnimationFrame(frame);
  };
  const jump = () => {
    progress = from = target = scrollProgress();
    paint();
  };
  const refresh = () => {
    measure();
    jump();
  };
  const warmImages = () => {
    if (!parts || parts.mosaic === warmed) return;
    warmed = parts.mosaic;
    for (const img of warmed.querySelectorAll("img")) {
      img.loading = "eager";
      img.decode().catch(() => {});
    }
  };

  const onScreen = () => {
    const r = section.getBoundingClientRect();
    return r.height > 0 && r.bottom > 0 && r.top < window.innerHeight;
  };
  // Only take over the layout while the section is off screen, so nothing jumps.
  const goLive = () => {
    live = true;
    section.setAttribute("data-live", "");
    refresh();
    if (near) warmImages();
  };

  const nearby = new IntersectionObserver(
    (entries) => {
      near = entries.some((e) => e.isIntersecting);
      if (near && live) warmImages();
    },
    { rootMargin: "100% 0px" },
  );
  nearby.observe(section);
  if (!onScreen()) goLive();

  let offScroll = null;
  const setRunning = (run) => {
    if (!live) {
      if (!run && !onScreen()) goLive();
      if (!live) return;
    }
    if (run === !!offScroll) return;
    if (run) {
      jump();
      offScroll = listen(window, "scroll", onScroll, { passive: true });
    } else {
      offScroll();
      offScroll = null;
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const stopGate = motionGate(section, setRunning);
  const onResize = () => {
    resizeRaf ||= requestAnimationFrame(() => {
      resizeRaf = 0;
      if (live) refresh();
    });
  };
  const offs = [
    listen(window, "resize", onResize),
    listen(document, PANEL_SHOWN, (e) => {
      if (!live || !stage.contains(e.target)) return;
      refresh();
      if (near) warmImages();
    }),
  ];
  let alive = true;
  document.fonts.ready.then(() => alive && onResize());

  return () => {
    alive = false;
    nearby.disconnect();
    stopGate();
    offScroll?.();
    offs.forEach((off) => off());
    cancelAnimationFrame(raf);
    cancelAnimationFrame(resizeRaf);
    if (parts) clearStyles(parts);
    live = false;
    section.removeAttribute("data-live");
  };
}

export function startMosaicMoment(section) {
  const allowed = matchMedia(ALLOWED);
  let stop = null;
  const update = () => {
    if (allowed.matches && !stop) stop = runScene(section);
    else if (!allowed.matches && stop) {
      stop();
      stop = null;
    }
  };
  update();
  const off = listen(allowed, "change", update);
  return () => {
    off();
    stop?.();
    stop = null;
  };
}
