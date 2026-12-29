import { useEffect, useRef } from "react";

// Cloudflare's public always-passes test key, the same mode the staging page runs in.
const SITE_KEY = "1x00000000000000000000AA";
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let script;
const loadTurnstile = () =>
  (script ??= new Promise((resolve, reject) => {
    const tag = document.createElement("script");
    tag.src = SRC;
    tag.async = true;
    tag.onload = () => resolve(window.turnstile);
    tag.onerror = () => {
      script = undefined;
      tag.remove();
      reject(new Error("Turnstile failed to load"));
    };
    document.head.append(tag);
  }));

export function Turnstile({ onToken }) {
  const box = useRef(null);
  const latest = useRef(onToken);
  useEffect(() => {
    latest.current = onToken;
  });
  useEffect(() => {
    let id;
    let alive = true;
    loadTurnstile().then(
      (turnstile) => {
        if (!alive) return;
        id = turnstile.render(box.current, {
          sitekey: SITE_KEY,
          callback: (token) => latest.current(token),
          "expired-callback": () => latest.current(""),
        });
      },
      (error) => console.error(error),
    );
    return () => {
      alive = false;
      if (id) window.turnstile.remove(id);
    };
  }, []);
  return <div ref={box} id="cf-turnstile" className="sxaf-captcha" />;
}
