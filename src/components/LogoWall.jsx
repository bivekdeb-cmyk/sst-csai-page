import { useEffect, useRef, useState } from "react";
import { LogoImage } from "./LogoImage.jsx";

const TURN_EVERY_MS = 1400;
// The tile grid's own breakpoints: 3 columns on phones, 6 on tablets, 8 on desktop.
const wide = matchMedia("(width >= 1056px)");
const medium = matchMedia("(width >= 672px)");
const columnCount = () => (wide.matches ? 8 : medium.matches ? 6 : 3);

const firstDeal = (total, tiles) => ({
  shown: Array.from({ length: Math.min(total, tiles) }, (_, i) => i),
  waiting: Array.from({ length: Math.max(0, total - tiles) }, (_, i) => tiles + i),
  turned: null,
  turns: 0,
});

// Swaps one tile for the logo that has waited longest. The step keeps turns out of order, and must not
// divide the number of tiles or some would never turn.
function turnNext({ shown, waiting, turns }) {
  const step = [5, 3, 7].find((n) => shown.length % n);
  const tile = (turns * step + 2) % shown.length;
  const [next, ...rest] = waiting;
  return {
    shown: shown.map((logo, i) => (i === tile ? next : logo)),
    waiting: [...rest, shown[tile]],
    turned: tile,
    turns: turns + 1,
  };
}

// Deals logos onto a fixed number of tiles. Logos that don't fit take turns, one tile at a time.
export function useTurningLogos(logos, tiles) {
  const root = useRef(null);
  const [deal, setDeal] = useState(() => firstDeal(logos.length, tiles));

  useEffect(() => {
    setDeal(firstDeal(logos.length, tiles));
    if (logos.length <= tiles || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(root.current);
    const timer = setInterval(() => {
      if (visible && !document.hidden && !root.current.matches(":hover")) setDeal(turnNext);
    }, TURN_EVERY_MS);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [logos, tiles]);

  return [root, deal];
}

// Keeps waiting logos loaded so a tile never turns to an empty face.
export function LogoPreload({ logos }) {
  return (
    <div hidden>
      {logos.map(([file]) => (
        <img key={file} src={`/images/logos/${file}.webp`} alt="" />
      ))}
    </div>
  );
}

// A fixed grid whose tiles flip.
function FlippingGrid({ logos, tiles }) {
  const [grid, deal] = useTurningLogos(logos, tiles);
  return (
    <ul className="sxlw-grid" aria-hidden="true" ref={grid}>
      {deal.shown.map((logo, tile) => {
        const [file] = logos[logo];
        return (
          <li className="sxlw-cell" key={tile}>
            <div className="sxlw-card" key={file} data-turned={deal.turned === tile ? "" : undefined}>
              <div className="sxlw-face">
                <LogoImage file={file} name="" />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function LogoWall({ title, logos, rows, phoneRows, note }) {
  const [columns, setColumns] = useState(columnCount);

  useEffect(() => {
    const update = () => setColumns(columnCount());
    wide.addEventListener("change", update);
    medium.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      medium.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="sxlw" data-title="3">
      <h3
        data-slot="heading"
        data-size="3"
        className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h3 in-data-[surface-ink=on-image]:text-on-image-ink sx-sh sx-sh--3"
      >
        {title}
      </h3>
      <p className="sr-only">{logos.map(([, name]) => name).join(", ")}</p>
      <FlippingGrid logos={logos} tiles={columns * (columns === 3 ? phoneRows : rows)} />
      <LogoPreload logos={logos} />
      {note && <p className="sxfb-wall-note">{note}</p>}
    </div>
  );
}
