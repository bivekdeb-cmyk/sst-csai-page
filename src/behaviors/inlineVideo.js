import { embedUrl } from "../lib/youtube.js";
import { isPlainClick, listen } from "./shared.js";

// Swaps a card's play button for the YouTube player in place.
export function startInlineVideo(el) {
  const link = el.querySelector("a.sxc-play");
  if (!link) return null;
  let frame = null;
  const off = listen(link, "click", (e) => {
    if (!isPlainClick(e)) return;
    const src = embedUrl(link.dataset.video);
    if (!src) return;
    e.preventDefault();
    if (frame) return;
    frame = document.createElement("iframe");
    frame.className = "sxc-frame";
    frame.src = src;
    frame.title = link.dataset.videoTitle || "Video";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    link.hidden = true;
    link.after(frame);
    frame.focus();
  });
  return () => {
    off();
    if (frame) {
      frame.remove();
      link.hidden = false;
    }
  };
}
