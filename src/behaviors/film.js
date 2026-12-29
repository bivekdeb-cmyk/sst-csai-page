import { listen, motionGate } from "./shared.js";

// Background film: plays only while at least 35% is on screen, after the page has loaded.
export function startFilm(el) {
  const video = el instanceof HTMLVideoElement ? el : el.querySelector("video");
  if (!video) return null;
  video.muted = true;
  const offPlaying = listen(video, "playing", () => video.setAttribute("data-on", ""));
  let stopGate = null;
  const begin = () => {
    stopGate = motionGate(
      video,
      (run) => {
        if (!run) return video.pause();
        video.preload = "auto";
        video.play()?.catch(() => {});
      },
      { threshold: 0.35 },
    );
  };
  let offLoad = null;
  if (document.readyState === "complete") begin();
  else offLoad = listen(window, "load", begin, { once: true });
  return () => {
    offLoad?.();
    stopGate?.();
    offPlaying();
    video.pause();
  };
}
