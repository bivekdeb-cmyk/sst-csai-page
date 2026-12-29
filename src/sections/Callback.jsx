import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

const callback = { "data-sx-ctl": "form", "data-form-modal": "callback", "aria-haspopup": "dialog" };

export default function Callback() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24 sxs-continue"
        id="talk-to-us"
        aria-labelledby="talk-to-us-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="talk-to-us"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="tn tn-dark sxs-panel" data-brand="sst" data-theme="dark">
            <div className="sxs-body">
              <div
                className="tn tn-dark sxc sxfb-cover"
                data-style="cover"
                data-ground="photo"
                data-brand="sst"
                data-theme="dark"
                data-sx-enter="card"
              >
                <img
                  className="sxc-cover-photo"
                  src="/images/sst-campus-classroom-peer-review-1400.webp"
                  alt="Two SST students smiling and talking over a laptop"
                  loading="lazy"
                  decoding="async"
                  style={{ "--sxc-focus": "50% 40%" }}
                />
                <img
                  className="sxc-cover-photo sxc-cover-blur"
                  src="/images/sst-campus-classroom-peer-review-1400.webp"
                  alt="" aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  style={{ "--sxc-focus": "50% 40%" }}
                />
                <span className="sxc-scrim" aria-hidden="true" />
                <div className="sxc-copy">
                  <h2
                    data-slot="heading"
                    data-size="display"
                    className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxc-cover-title"
                    id="talk-to-us-title"
                  >
                    Plan your next step with confidence
                  </h2>
                  <p
                    data-slot="text"
                    data-tone="primary"
                    data-size="lg"
                    className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content in-data-[surface-ink=on-image]:text-on-image-ink type-body-lg sxc-line"
                  >
                    Connect with our Admission Counsellor to:
                  </p>
                  <ul className="sxfb-points">
                    <li>Understand the admission process</li>
                    <li>Explore scholarships &amp; degree options</li>
                    <li>Discover if SST is the right fit for your goals</li>
                  </ul>
                  <div className="sxc-actions">
                    <Button
                      variant="primary"
                      size="lg"
                      href="#callback"
                      data-click-type="cta_click"
                      data-click-text="Request callback"
                      {...callback}
                    >
                      Request callback
                      <Icon name="arrow-right-bold" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
