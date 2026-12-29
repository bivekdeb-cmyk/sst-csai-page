import { Icon } from "./Icon.jsx";

// Card row with native scrolling, arrows and page dots (behaviors/row.js).
export function Carousel({ id, what = "cards", children, ...props }) {
  return (
    <div className="sxcr" data-layout="row" data-phone="row" data-sx-bleed="" data-sx-ctl="row" {...props}>
      <ul className="sxcr-track">{children}</ul>
      <div className="sxcr-nav-wrap">
        <div className="sxcr-nav-frame">
          <div className="sxcn" data-what={what}>
            <Arrow side="prev" icon="caret-left-bold" label={`Previous ${what}`} />
            <div className="sxcn-dots" role="group" aria-label={`Choose ${what}`} id={`${id}-dots`} hidden />
            <Arrow side="next" icon="caret-right-bold" label={`Next ${what}`} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Arrow({ side, icon, label }) {
  return (
    <button
      type="button"
      className="sxcn-arrow gtm-track-element"
      data-side={side}
      aria-label={label}
      hidden
      data-click-type={`carousel_${side}`}
      data-click-text={label}
    >
      <Icon name={icon} />
    </button>
  );
}
