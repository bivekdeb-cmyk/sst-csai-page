import { useEffect, useLayoutEffect, useRef, useState } from "react";

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,iframe,[tabindex]:not([tabindex="-1"])';

export const firstFocusable = (root) =>
  [...(root?.querySelectorAll(FOCUSABLE) ?? [])].find((el) => el.getClientRects().length > 0);

export const sectionOf = (el) => el.closest("[data-track-section]")?.getAttribute("data-track-section") ?? undefined;

// Stops the page scrolling behind a modal without the layout shifting when the scrollbar goes.
function lockScroll() {
  const root = document.documentElement;
  const gap = Math.max(0, window.innerWidth - root.clientWidth);
  if (gap) root.style.setProperty("--sxo-gap", `${gap}px`);
  root.setAttribute("data-sx-overlay-lock", "");
  return () => {
    root.removeAttribute("data-sx-overlay-lock");
    root.style.removeProperty("--sxo-gap");
  };
}

// Opens a <dialog> modally for as long as the component is mounted, then returns focus.
export function useModalDialog({ focusFirst, returnTo, nested = false }) {
  const ref = useRef(null);
  const latest = useRef(null);
  useLayoutEffect(() => {
    latest.current = { focusFirst, returnTo };
  });
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    const unlock = nested ? () => {} : lockScroll();
    latest.current.focusFirst()?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      unlock();
      const target = latest.current.returnTo();
      if (target?.isConnected) target.focus({ preventScroll: true });
    };
  }, [nested]);
  return ref;
}

// Keeps a closing panel mounted until its exit animation has finished.
export function usePresence(open, panelRef) {
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);
  useEffect(() => {
    if (open || !present) return;
    const panel = panelRef.current;
    if (!panel || getComputedStyle(panel).animationName === "none") return setPresent(false);
    const done = (e) => {
      if (!e || e.target === panel) setPresent(false);
    };
    panel.addEventListener("animationend", done);
    const timer = setTimeout(done, 600);
    return () => {
      panel.removeEventListener("animationend", done);
      clearTimeout(timer);
    };
  }, [open, present, panelRef]);
  return present;
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const mql = matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}
