import { useEffect } from "react";
import { startEntrance } from "./entrance.js";
import { startFilm } from "./film.js";
import { startHeader } from "./header.js";
import { startInlineVideo } from "./inlineVideo.js";
import { startLogoWall } from "./logoWall.js";
import { startMarquee } from "./marquee.js";
import { startMosaicMoment } from "./mosaicMoment.js";
import { startRow } from "./row.js";
import { startTabs } from "./tabs.js";
import { startTerms } from "./terms.js";

// Each element opts in with data-sx-ctl="<name>". Every start() returns its own cleanup.
const BEHAVIORS = {
  chrome: startHeader,
  entrance: startEntrance,
  film: startFilm,
  flip: startLogoWall,
  marquee: startMarquee,
  moment: startMosaicMoment,
  row: startRow,
  tabs: startTabs,
  terms: startTerms,
  video: startInlineVideo,
};

export function useBehaviors(rootRef) {
  useEffect(() => {
    const cleanups = [];
    for (const el of rootRef.current.querySelectorAll("[data-sx-ctl]")) {
      const cleanup = BEHAVIORS[el.dataset.sxCtl]?.(el);
      if (cleanup) cleanups.push(cleanup);
    }
    return () => cleanups.reverse().forEach((fn) => fn());
  }, [rootRef]);
}
