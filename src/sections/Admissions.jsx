import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

export default function Admissions() {
  return (
    <div className="tn tn-dark" data-section-tone="dark" data-brand="sst" data-theme="dark">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="admissions"
        aria-labelledby="admissions-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="admissions"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-body">
            <div className="sxad">
              <div className="sxad-top">
                <div className="sxad-left">
                  <p
                    data-slot="heading"
                    data-size="eyebrow"
                    className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand"
                  >
                    Admissions
                  </p>
                  <h2
                    data-slot="heading"
                    data-size="display"
                    className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))]"
                    id="admissions-title"
                  >
                    {"Your path "}
                    <span className="h-tail">to SST.</span>
                  </h2>
                  <p className="sxad-lede">One application for both programmes. Apply by 9 January 2027.</p>
                  <div className="sxad-card sxad-elig" data-sx-enter="card">
                    <h3>Eligibility</h3>
                    <p>You are 20 or under on 1 July 2027, with 60%+ in Class 12 Maths.</p>
                  </div>
                  <div className="sxad-ctas">
                    <Button
                      variant="primary"
                      size="lg"
                      href="#apply"
                      data-click-type="cta_click"
                      data-click-text="Apply Now"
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
                    <a
                      href="https://www.scaler.com/school-of-technology/admission/"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-click-type="cta_click"
                      data-click-text="Check eligibility"
                      className="sx-cta-link gtm-track-element"
                    >
                      Check eligibility<span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <div className="sxad-right">
                  <div className="sxad-card sxad-proc" data-sx-enter="card">
                    <h3>Four steps to join</h3>
                    <ol className="sxad-steps">
                      <li>
                        <span>01</span>
                        <div className="sxad-step">
                          <b>Apply</b>
                          <small>Fill the form, rank both programmes and record a short video essay.</small>
                        </div>
                      </li>
                      <li>
                        <span>02</span>
                        <div className="sxad-step">
                          <b>Take NSET</b>
                          <small>A ₹1,000 test of maths and problem-solving, with one free retake.</small>
                        </div>
                      </li>
                      <li>
                        <span>03</span>
                        <div className="sxad-step">
                          <b>Interview</b>
                          <small>Two 1:1 online interviews: one AI-led, one industry-led.</small>
                        </div>
                      </li>
                      <li>
                        <span>04</span>
                        <div className="sxad-step">
                          <b>Decision</b>
                          <small>Hear back in 7 to 10 days, then enrol.</small>
                        </div>
                      </li>
                    </ol>
                    <p className="sxad-fast">
                      <b>Fast track</b>JEE Main 92+ percentile or SAT 1430+
                    </p>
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
