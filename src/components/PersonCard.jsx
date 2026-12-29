// Dark card with a portrait beside the name, role and company. "tile" is the colour behind an inset company mark.
export function PersonCard({ name, role, image, company, mark, tile, wordmark }) {
  return (
    <li>
      <div className="sxp-slot">
        <article className="sxp" data-brand="sst" data-theme="dark" data-sx-enter="card">
          <img className="sxp-photo" src={image} alt="" loading="lazy" decoding="async" />
          <div className="sxp-body">
            <h3 className="sxp-lead">{name}</h3>
            <hr className="sxp-rule" />
            <p className="sxp-role">{role}</p>
            {wordmark ? (
              <span className="sxp-wm">
                <img src={wordmark} alt={company} loading="lazy" decoding="async" />
              </span>
            ) : (
              <span className="sxp-co">
                <span className="sxp-mark" data-inset={tile ? "" : undefined} style={{ "--sxp-tile": tile }}>
                  <img src={mark} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="sxp-co-name">{company}</span>
              </span>
            )}
          </div>
        </article>
      </div>
    </li>
  );
}
