import { Logo } from "../components/Logo.jsx";
import { FOOTER_LINKS } from "../data/navigation.js";

const SOCIAL = [
  ["Facebook", "https://www.facebook.com/ScalerSchoolOfTechnology/", "facebook.svg"],
  ["YouTube", "https://www.youtube.com/@ScalerSchoolOfTechnology", "youtube.svg"],
  ["LinkedIn", "https://in.linkedin.com/school/scaler-school-of-technology/", "linkedin.svg"],
  ["X", "https://x.com/Scaler_SST", "x.png"],
  ["Instagram", "https://www.instagram.com/scaler_school_of_technology/", "instagram.svg"],
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="tn tn-dark sxft"
      data-section-tone="dark"
      data-brand="sst"
      data-theme="dark"
      data-track-section="footer"
    >
      <div className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)">
        <div className="sxft-main">
          <div>
            <a className="sxft-logo" href="#top" aria-label="Scaler School of Technology, home">
              <Logo />
            </a>
            <h2 className="sxft-title">Follow us on</h2>
            <ul className="sxft-social">
              {SOCIAL.map(([name, href, icon]) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                    <img src={`/images/icons/${icon}`} alt="" loading="lazy" decoding="async" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Explore">
            <h2 className="sxft-title">Explore</h2>
            <ul>
              {FOOTER_LINKS.map(([label, href]) => (
                <li key={label}>
                  <a
                    className="gtm-track-element"
                    href={href}
                    data-click-type="footer_link_click"
                    data-click-text={label}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="sxft-title">Campus</h2>
            <address>
              Scaler School of Technology
              <br />
              Electronic City Phase 1, near Shikaripalya Main Road
              <br />
              Bengaluru, Karnataka 560100
            </address>
          </div>
        </div>
        <p className="sxft-tag">#CreateImpact</p>
        <div className="sxft-legal">
          <p>© 2027 InterviewBit Technologies Pvt. Ltd. All Rights Reserved.</p>
          <p>
            Scaler School of Technology offers a certificate-based program. It is not a university/college and does not
            confer degrees.
          </p>
        </div>
      </div>
    </footer>
  );
}
