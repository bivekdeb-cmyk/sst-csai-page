import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

export default function Closing() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="closing"
        aria-labelledby="closing-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="closing"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="tn tn-dark sxs-panel" data-brand="sst" data-theme="dark">
            <div className="sxs-body">
              <div
                className="tn tn-dark sxc"
                data-style="cover"
                data-ground="photo"
                data-brand="sst"
                data-theme="dark"
                data-sx-enter="card"
              >
                <picture>
                  <source
                    media="(max-width: 671.98px)"
                    srcSet="/images/sst-closing-student-speaking-phone-960.webp"
                  />
                  <img
                    className="sxc-cover-photo"
                    src="/images/sst-closing-students-laughing-1600.webp"
                    alt="Four SST students laughing together on campus"
                    loading="lazy"
                    decoding="async"
                    style={{ "--sxc-focus": "50% 50%" }}
                  />
                </picture>
                <picture>
                  <source
                    media="(max-width: 671.98px)"
                    srcSet="/images/sst-closing-student-speaking-phone-960.webp"
                  />
                  <img
                    className="sxc-cover-photo sxc-cover-blur"
                    src="/images/sst-closing-students-laughing-1600.webp"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    style={{ "--sxc-focus": "50% 50%" }}
                  />
                </picture>
                <span className="sxc-scrim" aria-hidden="true" />
                <div className="sxc-copy">
                  <h2
                    data-slot="heading"
                    data-size="display"
                    className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxc-cover-title"
                    id="closing-title"
                  >
                    Don't just study the future. Build it.
                  </h2>
                  <p
                    data-slot="text"
                    data-tone="primary"
                    data-size="lg"
                    className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content in-data-[surface-ink=on-image]:text-on-image-ink type-body-lg sxc-line"
                  >
                    Applications for the 2027 intake close on 9 January 2027.
                  </p>
                  <div className="sxc-actions">
                    <Button
                      variant="primary"
                      size="lg"
                      href="#apply"
                      data-click-type="cta_click"
                      data-click-text="Apply now"
                      data-sx-ctl="form"
                      data-form-modal="apply"
                      aria-haspopup="dialog"
                    >
                      <span className="sxfm-labels">
                        <span data-label="apply">Apply now</span>
                        <span data-label="start">Start application</span>
                        <span data-label="resume">Resume application</span>
                      </span>
                      <span className="sxfm-sizer" aria-hidden="true">
                        <span>Apply now</span>
                        <span>Start application</span>
                        <span>Resume application</span>
                      </span>
                      <Icon name="arrow-right-bold" />
                    </Button>
                    <Button
                      variant="secondary"
                      size="md"
                      href="#brochure"
                      data-click-type="cta_click"
                      data-click-text="Download brochure"
                      data-sx-ctl="form"
                      data-form-modal="brochure"
                      aria-haspopup="dialog"
                    >
                      Download brochure
                      <Icon name="download-simple-bold" />
                    </Button>
                  </div>
                  <dl className="sxc-facts">
                    <div>
                      <dt>undergraduate programme</dt>
                      <dd>4 years</dd>
                    </div>
                    <div>
                      <dt>residential campus</dt>
                      <dd>20-acre</dd>
                    </div>
                    <div>
                      <dt>average CTC</dt>
                      <dd>₹20.4 L</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
