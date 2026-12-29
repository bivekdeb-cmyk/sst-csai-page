import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

export default function Degree() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="degree"
        aria-labelledby="degree-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="degree"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-headrow" data-space="large">
            <div className="sxs-head" data-width="measure">
              <p
                data-slot="heading"
                data-size="eyebrow"
                className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand sxs-eyebrow"
              >
                Your degree
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="degree-title"
              >
                What degree will I get?
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                SST's four-year programme is certificate-based. Alongside it, you earn a UGC-recognised
                degree.
              </p>
            </div>
          </div>
          <div className="sxs-body">
            <div className="sxsg">
              <ul className="sxsg-list" data-look="boxes" data-cols="2">
                <li className="sxsg-box" data-sx-enter="card">
                  <div>
                    <p className="sxsg-box-value">{"CS & AI"}</p>
                    <p className="sxsg-box-label">
                      A BS from IIT Madras or a BSc (Hons) from BITS Pilani, alongside the SST programme.
                    </p>
                  </div>
                </li>
                <li className="sxsg-box" data-sx-enter="card">
                  <div>
                    <p className="sxsg-box-value">{"AI & Business"}</p>
                    <p className="sxsg-box-label">A BSc (Hons) in Computer Science from BITS Pilani</p>
                  </div>
                </li>
              </ul>
            </div>
            <article className="sxc" data-style="feature_left" data-media="youtube_lightbox">
              <a
                className="sxc-feature-photo sxc-feature-pop gtm-track-element"
                aria-label={"Play: Placements & the Degree Question at SST - Answered"}
                href="https://www.youtube.com/watch?v=2T15g3ddvsw"
                target="_blank"
                rel="noopener noreferrer"
                data-sx-ctl="overlay"
                data-overlay="video"
                data-youtube="2T15g3ddvsw"
                data-youtube-title={"Placements & the Degree Question at SST - Answered"}
                data-click-type="video_play_click"
                data-click-text={"Placements & the Degree Question at SST - Answered"}
                aria-haspopup="dialog"
              >
                <img
                  src="/images/sst-yt-2t15g3ddvsw-960.webp"
                  alt=""
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
                <span className="sxc-disc" aria-hidden="true">
                  <Icon name="play-fill" />
                </span>
              </a>
              <div className="sxc-feature-body">
                <p className="sxc-feature-label">The degree question</p>
                <h3
                  data-slot="heading"
                  data-size="2"
                  className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink sxc-feature-title"
                >
                  {"Placements & the Degree Question at SST - Answered"}
                </h3>
                <p className="sxc-feature-line">
                  SST students are recommended to independently pursue a BS from IIT Madras or BSc Hons from
                  BITS Pilani - UGC recognised, and fully eligible for top tech jobs, MS and MBA abroad.
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  className="sxc-feature-watch"
                  href="https://www.youtube.com/watch?v=2T15g3ddvsw"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-sx-ctl="overlay"
                  data-overlay="video"
                  data-youtube="2T15g3ddvsw"
                  data-youtube-title={"Placements & the Degree Question at SST - Answered"}
                  data-click-type="video_play_click"
                  data-click-text={"Placements & the Degree Question at SST - Answered"}
                >
                  <Icon name="play-fill" />
                  Watch the degree explainer
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
