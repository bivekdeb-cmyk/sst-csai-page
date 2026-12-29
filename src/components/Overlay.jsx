import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { isPlainClick } from "../behaviors/shared.js";
import { firstFocusable, sectionOf, useMediaQuery, useModalDialog, usePresence } from "../lib/modal.js";
import { embedUrl } from "../lib/youtube.js";
import { Glyph } from "./Glyph.jsx";
import { Icon } from "./Icon.jsx";
import { DRAWER, PANEL_CLOSE, SHEET } from "./panelClasses.js";

const SHEET_TRIGGER = 'details[data-overlay="sheet"] > summary';
const VIDEO_TRIGGER = 'a[data-overlay="video"]';

// Opens the page's <details data-overlay="sheet"> blocks in a drawer (bottom sheet on phones),
// and data-overlay="video" links in a lightbox.
export function OverlayHost() {
  const [sheet, setSheet] = useState(null); // { el, content }
  const [sheetOpen, setSheetOpen] = useState(false);
  const [video, setVideo] = useState(null);

  const openSheet = (el) => {
    setSheet({ el, content: contentOf(el) });
    setSheetOpen(true);
  };

  useEffect(() => {
    const activate = (e) => {
      const summary = e.target.closest?.(SHEET_TRIGGER);
      const link = e.target.closest?.(VIDEO_TRIGGER);
      if (summary && !summary.parentElement.open) {
        e.preventDefault();
        openSheet(summary.parentElement);
      } else if (link && embedUrl(link.dataset.youtube)) {
        e.preventDefault();
        setVideo(link);
      }
    };
    const onClick = (e) => isPlainClick(e) && activate(e);
    const onKey = (e) => e.key === " " && !e.repeat && e.target.closest?.(VIDEO_TRIGGER) && activate(e);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div data-sx-overlay-host="" data-brand="sst" data-theme="light">
      {sheet && (
        <TermSheet
          {...sheet}
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          onExited={() => setSheet(null)}
          onNavigate={openSheet}
        />
      )}
      {video && <VideoLightbox link={video} nested={sheetOpen} onClose={() => setVideo(null)} />}
    </div>
  );
}

const contentCache = new WeakMap(); // content leaves its <details> while it is shown in the drawer
function contentOf(details) {
  if (!contentCache.has(details)) contentCache.set(details, details.querySelector(":scope > [data-overlay-content]"));
  return contentCache.get(details);
}
const textOf = (content, part) =>
  content.querySelector(`[data-overlay-${part}]`)?.textContent.replace(/\s+/g, " ").trim() ?? "";

// Moves the existing content node into the panel, and back into the page afterwards.
function MovedContent({ el, content }) {
  const slot = useRef(null);
  useLayoutEffect(() => {
    const home = content.nextSibling;
    slot.current.appendChild(content);
    slot.current.closest('[data-slot$="body"]')?.scrollTo({ top: 0 });
    return () => el.insertBefore(content, home);
  }, [el, content]);
  return <div ref={slot} className="sxo-slot" />;
}

function Pager({ el, onNavigate }) {
  const group = el.dataset.overlayGroup;
  const all = [...document.querySelectorAll('details[data-overlay="sheet"][data-overlay-group]')].filter(
    (d) => d.dataset.overlayGroup === group,
  );
  const at = all.indexOf(el);
  const prev = all[at - 1];
  const next = all[at + 1];
  if (!prev && !next) return null;
  const button = (target, dir) => {
    const kicker = textOf(contentOf(target), "kicker");
    const title = textOf(contentOf(target), "title");
    return (
      <button
        type="button"
        className={dir === "next" ? "sxo-next gtm-track-element" : "gtm-track-element"}
        data-click-type={`overlay_${dir}`}
        data-click-text={title || kicker || dir}
        onClick={() => onNavigate(target)}
      >
        <small>
          {dir === "prev" && <Icon name="arrow-left" />}
          {dir === "prev" && " "}
          {kicker}
          {dir === "next" && " "}
          {dir === "next" && <Icon name="arrow-right" />}
        </small>
        {title}
      </button>
    );
  };
  return (
    <nav className="sxo-pager" aria-label="Other terms">
      {prev ? button(prev, "prev") : <span />}
      {next && button(next, "next")}
    </nav>
  );
}

// Drag the grabber down to dismiss the bottom sheet.
function useDragToClose(panelRef, onClose) {
  const drag = useRef(null);
  const apply = (y, snap) => {
    const panel = panelRef.current;
    if (!panel) return;
    panel.toggleAttribute("data-sxo-snap", snap);
    panel.toggleAttribute("data-sxo-drag", y > 0);
    if (y > 0) panel.style.setProperty("--sxo-drag", `${y}px`);
    else panel.style.removeProperty("--sxo-drag");
  };
  const end = (e) => {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    drag.current = null;
    const y = Math.max(0, e.clientY - d.startY);
    const far = y > 0.25 * (panelRef.current?.offsetHeight ?? 0);
    if (e.type === "pointerup" && y > 0 && (far || d.velocity > 0.5)) onClose();
    else apply(0, true);
  };
  return {
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { id: e.pointerId, startY: e.clientY, y: e.clientY, time: performance.now(), velocity: 0 };
    },
    onPointerMove: (e) => {
      const d = drag.current;
      if (d?.id !== e.pointerId) return;
      const now = performance.now();
      d.velocity = (e.clientY - d.y) / Math.max(1, now - d.time);
      d.y = e.clientY;
      d.time = now;
      apply(Math.max(0, e.clientY - d.startY), false);
    },
    onPointerUp: end,
    onPointerCancel: end,
  };
}

function TermSheet({ open, onExited, ...props }) {
  const panelRef = useRef(null);
  const wide = useMediaQuery("(min-width: 768px)");
  const present = usePresence(open, panelRef);
  useEffect(() => {
    if (!present) onExited();
  });
  if (!present) return null;
  // Keyed so that crossing the breakpoint swaps drawer and sheet cleanly.
  return <TermSheetDialog key={wide ? "drawer" : "sheet"} wide={wide} open={open} panelRef={panelRef} {...props} />;
}

function TermSheetDialog({ el, content, open, wide, panelRef, onClose, onNavigate }) {
  const ui = wide ? DRAWER : SHEET;
  const id = useId();
  const titleRef = useRef(null);
  const drag = useDragToClose(panelRef, onClose);
  const dialogRef = useModalDialog({
    focusFirst: () => firstFocusable(panelRef.current),
    returnTo: () => el.querySelector(":scope > summary"),
  });
  const shown = useRef(el);
  useLayoutEffect(() => {
    if (shown.current === el) return;
    shown.current = el;
    if (!panelRef.current.contains(document.activeElement)) titleRef.current.focus({ preventScroll: true });
  }, [el, panelRef]);

  const kicker = textOf(content, "kicker");
  const title = textOf(content, "title");
  const lede = textOf(content, "lede");
  const state = { "data-state": open ? "open" : "closed", "data-brand": "sst", "data-theme": "light" };
  return (
    <dialog
      ref={dialogRef}
      className="sxo-modal tn"
      aria-labelledby={`${id}t`}
      aria-describedby={lede ? `${id}d` : undefined}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div {...ui.overlay} {...state} onClick={onClose} />
      <div
        ref={panelRef}
        {...ui.content}
        className={`${ui.content.className} sxo-panel`}
        {...state}
        data-track-section={sectionOf(el)}
      >
        {!wide && (
          <div {...ui.grabber} {...drag}>
            <span {...ui.handle} />
          </div>
        )}
        <div {...ui.header}>
          <div {...ui.headerText}>
            {kicker && <p {...ui.eyebrow}>{kicker}</p>}
            <h2 ref={titleRef} {...ui.title} id={`${id}t`} tabIndex={-1}>
              {title}
            </h2>
            {lede && (
              <p {...ui.description} id={`${id}d`}>
                {lede}
              </p>
            )}
          </div>
          <button
            type="button"
            {...PANEL_CLOSE}
            className={`${PANEL_CLOSE.className} gtm-track-element`}
            aria-label={kicker ? `Close ${kicker}` : "Close"}
            data-click-type="overlay_close"
            data-click-text={title || kicker || "Close"}
            onClick={onClose}
          >
            <Glyph name="x" />
          </button>
        </div>
        <div {...ui.body}>
          <div className="sxo-stack">
            <MovedContent key={el.id || kicker} el={el} content={content} />
            <Pager el={el} onNavigate={onNavigate} />
          </div>
        </div>
      </div>
    </dialog>
  );
}

function VideoLightbox({ link, nested, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useModalDialog({ focusFirst: () => closeRef.current, returnTo: () => link, nested });
  const title = link.dataset.youtubeTitle || "Video";
  return (
    <dialog
      ref={dialogRef}
      className="sxo-modal"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="sxo-lb" data-brand="sst" data-theme="light" data-track-section={sectionOf(link)} onClick={onClose}>
        <div className="sxo-lb-frame" onClick={(e) => e.stopPropagation()}>
          <iframe
            src={embedUrl(link.dataset.youtube)}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <button
          ref={closeRef}
          type="button"
          className="sxo-lb-close gtm-track-element"
          aria-label="Close video"
          data-click-type="overlay_close"
          data-click-text={title}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          <Icon name="x-bold" />
        </button>
      </div>
    </dialog>
  );
}
