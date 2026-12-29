import { LogoImage } from "./LogoImage.jsx";

// Storyblok photo card: photo on top, text below. Without a photo, the company logo (or its name) fills the photo area.
export function StoryCard({ image, focus, title, by, text, logo }) {
  const [logoFile, company] = logo ?? [];
  return (
    <li>
      <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
        <div className="sxc-inset" data-logo-only={image ? undefined : ""}>
          {image && (
            <img className="sxc-pic" src={image} alt="" loading="lazy" decoding="async" style={{ "--sxc-focus": focus }} />
          )}
          {!image && (logoFile ? <LogoImage file={logoFile} name={company} /> : <span>{company}</span>)}
        </div>
        <div className="sxc-body">
          <h3 className="sxc-title">{title}</h3>
          <p className="sxc-by">{by}</p>
          <p className="sxc-text">{text}</p>
        </div>
      </article>
    </li>
  );
}
