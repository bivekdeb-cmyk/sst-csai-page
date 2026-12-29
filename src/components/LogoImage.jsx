import { LOGO_SCALE } from "../data/logos.js";

// A trimmed company logo sized by visual weight. The parent sets --logo-size.
export function LogoImage({ file, name, className = "" }) {
  return (
    <img
      className={`sxfb-mark ${className}`}
      src={`/images/logos/${file}.webp`}
      alt={name}
      style={{ "--logo-scale": LOGO_SCALE[file] }}
      decoding="async"
    />
  );
}
