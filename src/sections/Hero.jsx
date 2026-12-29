import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";
import { LogoImage } from "../components/LogoImage.jsx";
import { LogoPreload, useTurningLogos } from "../components/LogoWall.jsx";
import { LEADER_COMPANIES } from "../data/logos.js";

const VISIBLE_LOGOS = 5;

export default function Hero() {
  const [logoRow, deal] = useTurningLogos(LEADER_COMPANIES, VISIBLE_LOGOS);
  return (
    <div className="tn" data-section-tone="dark">
      <section
        id="first-fold"
        aria-labelledby="first-fold-title"
        className="sxs-edge"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="first-fold"
      >
        <div className="sxh" data-sx-hero="" data-sx-motion="" data-sx-frame="bleed">
          <div className="sxh-frame" data-brand="sst" data-theme="dark">
            <img
              className="sxh-film sxh-poster"
              src="/images/sst-csai-hero-poster-1280.webp"
              srcSet="/images/sst-csai-hero-poster-640.webp 640w, /images/sst-csai-hero-poster-960.webp 960w, /images/sst-csai-hero-poster-1280.webp 1280w"
              sizes="100vw"
              alt="Scaler School of Technology campus in Bangalore"
              width={1280}
              height={720}
              loading="eager"
              fetchPriority="high"
            />
            <video
              className="sxh-film sxh-video"
              data-sx-ctl="film"
              src="https://a.storyblok.com/f/295113574620426/1280x720/dae5d70608/sst-csai-hero-film.mp4"
              preload="none"
              muted
              loop
              playsInline
              aria-hidden="true"
            />
            <div className="sxh-fade" aria-hidden="true" />
            <div className="sxh-body">
              <div className="sxh-copy">
                <h1
                  data-slot="heading"
                  data-size="display"
                  className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-hero [font-weight:var(--type-headline-weight,var(--type-display-weight))] [letter-spacing:var(--type-headline-tracking,var(--type-display-tracking))] sxh-title"
                  id="first-fold-title"
                >
                  India's Ivy League for CS and AI
                </h1>
                <ul className="sxh-line sxh-pills" aria-label="Highlights">
                  <li>Industry Integrated 4 Year UG Programme</li>
                  <li>AI First Curriculum</li>
                  <li>20 LPA Avg CTC</li>
                </ul>
                <div className="sxh-actions" data-brand="sst" data-theme="light">
                  <Button
                    variant="primary"
                    size="lg"
                    href="#top"
                    data-click-type="cta_click"
                    data-click-text="Apply Now"
                    data-sx-ctl="form"
                    data-form-modal="apply"
                    aria-haspopup="dialog"
                  >
                    <span className="sxfm-labels">
                      <span data-label="apply">Apply Now</span>
                      <span data-label="start">Start application</span>
                      <span data-label="resume">Resume application</span>
                    </span>
                    <span className="sxfm-sizer" aria-hidden="true">
                      <span>Apply Now</span>
                      <span>Start application</span>
                      <span>Resume application</span>
                    </span>
                    <Icon name="arrow-up-right-bold" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    href="#top"
                    data-click-type="cta_click"
                    data-click-text="Download Brochure"
                    data-sx-ctl="form"
                    data-form-modal="brochure"
                    aria-haspopup="dialog"
                  >
                    Download Brochure
                    <Icon name="download-simple-bold" />
                  </Button>
                  <p className="sxh-note">
                    <Icon name="calendar-blank" />
                    Jan Intake Applications Open — Deadline 9th Jan
                  </p>
                </div>
              </div>
              <div className="sxh-side">
                <p className="sxh-label">
                  <span>Built by 100+ leaders from</span>
                </p>
                <p data-slot="visually-hidden" className="sr-only">
                  {LEADER_COMPANIES.map(([, name]) => name).join(", ")}
                </p>
                <ul className="sxh-flip sxfb-tiles" aria-hidden="true" ref={logoRow} style={{ "--sxh-tiles": VISIBLE_LOGOS }}>
                  {deal.shown.map((logo, tile) => {
                    const [file] = LEADER_COMPANIES[logo];
                    return (
                      <li className="sxh-tile" key={tile}>
                        <LogoImage key={file} file={file} name="" className={deal.turned === tile ? "sxfb-turned" : ""} />
                      </li>
                    );
                  })}
                </ul>
                <LogoPreload logos={LEADER_COMPANIES} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
