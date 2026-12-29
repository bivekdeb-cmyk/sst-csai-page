import { LogoWall } from "../components/LogoWall.jsx";
import { OFFERS_AND_INTERNSHIPS } from "../data/logos.js";
import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

export default function Placements() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="placements"
        aria-labelledby="placements-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="placements"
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
                Placements
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="placements-title"
              >
                Placed before graduation.
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                Results for the Class of 2027, our first batch. Placements are still in progress.
              </p>
            </div>
            <div className="sxs-head-aside">
              <div className="sxs-ctas">
                <Button
                  variant="secondary"
                  size="md"
                  href="#placement-report"
                  data-click-type="cta_click"
                  data-click-text="Download the placement report"
                  data-sx-ctl="form"
                  data-form-modal="placement-report"
                  aria-haspopup="dialog"
                >
                  Download the placement report
                  <Icon name="download-simple-bold" />
                </Button>
              </div>
            </div>
          </div>
          <div className="sxs-body">
            <LogoWall
              title="Where our students got internships and offers"
              logos={OFFERS_AND_INTERNSHIPS}
              rows={3}
              phoneRows={5}
              note="150+ other companies"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
