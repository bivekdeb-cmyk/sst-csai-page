import { useEffect, useId, useRef, useState } from "react";
import { isPlainClick } from "../behaviors/shared.js";
import { FORMS } from "../data/forms.js";
import { firstFocusable, sectionOf, useMediaQuery, useModalDialog, usePresence } from "../lib/modal.js";
import { Glyph } from "./Glyph.jsx";
import { LeadForm } from "./LeadForm.jsx";
import { Logo } from "./Logo.jsx";
import { DIALOG } from "./panelClasses.js";

const TRIGGER = "a[data-form-modal]";
const CORNER = new Set(["absolute", "top-4", "right-4", "z-raised", "short-sm:top-2"]);
const BAR_CLOSE = DIALOG.closeX.className
  .split(" ")
  .filter((c) => !CORNER.has(c))
  .join(" ");

// Any link with data-form-modal="<id>" opens the matching form from data/forms.js.
export function FormModalHost() {
  const [request, setRequest] = useState(null); // { trigger, form, id }
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const activate = (e) => {
      const trigger = e.target.closest?.(TRIGGER);
      if (!trigger || !FORMS[trigger.dataset.formModal]) return;
      e.preventDefault();
      setRequest({ trigger, form: trigger.dataset.formModal, id: performance.now() });
      setOpen(true);
    };
    const onClick = (e) => isPlainClick(e) && activate(e);
    const onKey = (e) => e.key === " " && !e.repeat && activate(e);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div data-sx-form-host="" data-brand="sst" data-theme="light">
      {request && (
        <FormModal
          key={request.id}
          {...request}
          open={open}
          onClose={() => setOpen(false)}
          onExited={() => setRequest(null)}
        />
      )}
    </div>
  );
}

function FormModal({ open, onExited, ...props }) {
  const panelRef = useRef(null);
  const present = usePresence(open, panelRef);
  useEffect(() => {
    if (!present) onExited();
  });
  if (!present) return null;
  return <FormDialog open={open} panelRef={panelRef} {...props} />;
}

// Focus goes back to the link, or to whatever visible menu contains it.
function returnTarget(trigger) {
  if (trigger.checkVisibility()) return trigger;
  return trigger.closest("details")?.querySelector(":scope > summary");
}

function FormDialog({ trigger, form, open, panelRef, onClose }) {
  const config = FORMS[form];
  const id = useId();
  const dialogRef = useModalDialog({
    focusFirst: () => firstFocusable(panelRef.current.querySelector(".sxfm-slot")),
    returnTo: () => returnTarget(trigger),
  });
  const Layout = config.layout === "full_screen" ? FullScreen : Centre;
  return (
    <dialog
      ref={dialogRef}
      className="sxfm-modal"
      aria-labelledby={`${id}t`}
      aria-describedby={`${id}d`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <Layout
        config={config}
        id={id}
        panelRef={panelRef}
        onClose={onClose}
        panel={{
          "data-state": open ? "open" : "closed",
          "data-brand": "sst",
          "data-theme": "light",
          "data-track-section": sectionOf(trigger),
        }}
      >
        <div className="sxfm-slot">
          <LeadForm form={form} settings={config.apply ?? config.lead} />
        </div>
      </Layout>
    </dialog>
  );
}

function Close({ className, title, onClose }) {
  return (
    <button
      type="button"
      {...DIALOG.closeX}
      className={`${className} gtm-track-element`}
      aria-label="Close"
      data-click-type="overlay_close"
      data-click-text={title}
      onClick={onClose}
    >
      <Glyph name="x-bold" />
    </button>
  );
}

function Centre({ config, id, panel, panelRef, onClose, children }) {
  return (
    <>
      <div
        {...DIALOG.overlay}
        aria-hidden="true"
        data-state={panel["data-state"]}
        data-brand="sst"
        data-theme="dark"
        onClick={onClose}
      />
      <div ref={panelRef} {...DIALOG.content} {...panel}>
        <div {...DIALOG.header}>
          <div {...DIALOG.headerText}>
            <Heading config={config} id={id} />
          </div>
        </div>
        <div {...DIALOG.body}>{children}</div>
        <Close className={DIALOG.closeX.className} title={config.title} onClose={onClose} />
      </div>
    </>
  );
}

function FullScreen({ config, id, panel, panelRef, onClose, children }) {
  const wide = useMediaQuery("(min-width: 1056px)");
  return (
    <div ref={panelRef} className="sxfm-fs" {...panel}>
      <div className="sxfm-bar">
        <div className="sxfm-brand">
          <Logo />
        </div>
        <Close className={BAR_CLOSE} title={config.title} onClose={onClose} />
      </div>
      {!wide && <Slides slides={config.slides} size="phone" />}
      <div className="sxfm-main">
        {wide && <Slides slides={config.slides} size="wide" />}
        <div className="sxfm-panel">
          <div className="sxfm-inner">
            <div className="sxfm-content">
              <div className="sxfm-head">
                <Heading config={config} id={id} />
              </div>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SLIDE_MS = 3200;

// Auto-advancing images that can also be swiped. A copy of the first slide at the end makes the loop seamless.
function Slides({ slides, size }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (still.matches || document.hidden || el.matches(":hover, :active")) return;
      const width = el.clientWidth;
      const index = Math.round(el.scrollLeft / width) % slides.length;
      if (index === 0) el.scrollTo({ left: 0, behavior: "instant" });
      el.scrollTo({ left: (index + 1) * width, behavior: "smooth" });
    }, SLIDE_MS);
    return () => clearInterval(timer);
  }, [slides]);
  return (
    <ul ref={ref} className="sxfb-slides" data-size={size} tabIndex={-1} aria-label="SST highlights">
      {[...slides, slides[0]].map((slide, i) => (
        <li key={i} aria-hidden={i === slides.length || undefined}>
          <img {...slide[size]} alt={slide.alt} decoding="async" />
        </li>
      ))}
    </ul>
  );
}

function Heading({ config, id }) {
  return (
    <>
      <h2 {...DIALOG.title} id={`${id}t`}>
        {config.title}
      </h2>
      <p {...DIALOG.description} id={`${id}d`}>
        {config.description}
      </p>
    </>
  );
}
