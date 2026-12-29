import { ICON_PATHS } from "./iconPaths.js";

// Icon sized by its parent's classes instead of 1em.
export function Glyph({ name, ...props }) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
