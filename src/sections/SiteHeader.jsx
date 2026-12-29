import { useState } from "react";
import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";
import { Logo } from "../components/Logo.jsx";
import { MAIN_LINKS, PROGRAMMES, SECTION_LINKS, TOP_LINKS } from "../data/navigation.js";

const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

function NavLink({ label, href, className = "", ...props }) {
  return (
    <a
      className={`${className} gtm-track-element`}
      href={href}
      data-click-type="nav_link_click"
      data-click-text={label}
      {...external(href)}
      {...props}
    >
      {label}
    </a>
  );
}

const FORM = { "data-sx-ctl": "form", "aria-haspopup": "dialog" };

function ApplyButton(props) {
  return (
    <Button
      variant="primary"
      href="#apply"
      data-click-type="cta_click"
      data-click-text="Apply now"
      data-form-modal="apply"
      {...FORM}
      {...props}
    >
      <span className="sxfm-labels">
        <span data-label="apply">Apply now</span>
        <span data-label="start">Start application</span>
        <span data-label="resume">Resume application</span>
      </span>
      <span className="sxfm-sizer" aria-hidden="true">
        <span>Apply now</span>
        <span>Start application</span>
        <span>Resume application</span>
      </span>
      <Icon name="arrow-right-bold" />
    </Button>
  );
}

function Programmes() {
  const [open, setOpen] = useState(false);
  return (
    <li
      className="sxnd"
      data-open={open ? "" : undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        className="sxn-link"
        aria-current="page"
        aria-expanded={open}
        aria-controls="programmes-menu"
        onClick={(e) => setOpen(e.detail === 0 ? !open : true)}
      >
        {"CS & AI"}
        <Icon name="caret-down" />
      </button>
      <ul className="sxnd-panel" id="programmes-menu">
        {PROGRAMMES.map(({ title, text, href, icon, current }) => (
          <li key={title}>
            <a href={href} aria-current={current ? "page" : undefined} onClick={() => setOpen(false)}>
              <span className="sxfb-ico" style={{ "--ico": `url(/images/icons/${icon}.svg)` }} aria-hidden="true" />
              <span>
                <b>{title}</b>
                <small>{text}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function SiteHeader() {
  return (
    <header
      className="sxn"
      data-sx-nav=""
      data-sx-ctl="chrome"
      data-brand="sst"
      data-theme="dark"
      data-track-section="header"
    >
      <nav className="sxn-top" aria-label="More from SST">
        <ul>
          {TOP_LINKS.map(([label, href]) => (
            <li key={label}>
              <NavLink label={label} href={href} />
            </li>
          ))}
        </ul>
      </nav>
      <div className="sxn-bar">
        <a
          className="sxn-logo gtm-track-element"
          href="#top"
          aria-label="Scaler School of Technology, home"
          data-click-type="nav_logo_click"
          data-click-text="Scaler School of Technology, home"
        >
          <span
            data-slot="logo"
            data-logo-brand="sst"
            data-variant="full"
            data-tone="color"
            data-surface="auto"
            data-size="md"
            aria-hidden="true"
            className="inline-flex shrink-0 items-center align-middle [&>svg]:h-full [&>svg]:w-auto [&>svg]:shrink-0 h-8"
          >
            <Logo />
          </span>
        </a>
        <nav className="sxn-nav" aria-label="Main">
          <ul>
            <li>
              <NavLink className="sxn-link" label="Home" href="#top" />
            </li>
            <Programmes />
            {MAIN_LINKS.map(([label, href]) => (
              <li key={label}>
                <NavLink className="sxn-link" label={label} href={href} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="sxn-actions">
          <Button
            variant="secondary"
            size="md"
            className="sxn-login"
            href="#login"
            data-click-type="nav_secondary_click"
            data-click-text="Login"
            data-form-modal="apply"
            {...FORM}
          >
            Login
          </Button>
          <ApplyButton size="md" className="sxn-primary" />
          <details className="sxn-menu">
            <summary
              className="sxn-burger gtm-track-element"
              aria-label="Menu"
              data-close-label="Close menu"
              data-click-type="nav_menu_click"
              data-click-text="Menu"
            >
              <Icon name="list-bold" className="sxn-ico-list" />
              <Icon name="x-bold" className="sxn-ico-x" />
            </summary>
            <div className="sxn-mobile" id="site-menu">
              <nav aria-label="Main">
                <ul className="sxn-mlinks">
                  {[
                    ["Home", "#top"],
                    ...PROGRAMMES.map((p) => [p.title, p.href]),
                    ...MAIN_LINKS,
                    ...TOP_LINKS,
                  ].map(([label, href]) => (
                    <li key={label}>
                      <NavLink label={label} href={href} />
                    </li>
                  ))}
                  <li>
                    <NavLink label="Talk to a counsellor" href="#callback" data-form-modal="callback" {...FORM} />
                  </li>
                  <li>
                    <NavLink label="Login" href="#login" data-form-modal="apply" {...FORM} />
                  </li>
                </ul>
              </nav>
              <ApplyButton size="lg" className="sxn-mcta" />
            </div>
          </details>
        </div>
      </div>
      <nav className="sxn-sections" aria-label="On this page">
        <ul>
          {SECTION_LINKS.map(([label, href]) => (
            <li key={label}>
              <NavLink label={label} href={href} />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
