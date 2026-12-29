import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";
import { InstagramIcon } from "../components/InstagramIcon.jsx";

export default function Campus() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="campus"
        aria-labelledby="campus-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="campus"
        data-stage=""
      >
        <div className="sxs-track" data-sx-ctl="moment">
          <div className="sxs-stage">
            <div
              data-slot="container"
              data-width="default"
              className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max) sxs-frame"
            >
              <div className="sxs-tabbed">
                <div className="sxs-headrow" data-space="large" data-tabs="">
                  <div className="sxs-head" data-width="balanced_narrow">
                    <p
                      data-slot="heading"
                      data-size="eyebrow"
                      className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand sxs-eyebrow"
                    >
                      Campus life
                    </p>
                    <h2
                      data-slot="heading"
                      data-size="display"
                      className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                      id="campus-title"
                    >
                      A fully residential 20-acre campus. In Bengaluru.
                    </h2>
                    <p
                      data-slot="text"
                      data-tone="secondary"
                      data-size="lg"
                      className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
                    >
                      Live, learn and build in Electronic City, Bengaluru.
                    </p>
                  </div>
                  <div className="sxt-switch" role="radiogroup" aria-label="Life at SST" data-sx-ctl="tabs">
                    <span className="sxt-pill" aria-hidden="true" />
                    <input
                      type="radio"
                      className="sxt-input"
                      id="campus-tabs-1"
                      data-tab="1"
                      aria-controls="campus-tabs-panel-1"
                      name="sx-tabs-campus"
                      defaultChecked
                      value="1"
                    />
                    <label
                      htmlFor="campus-tabs-1"
                      className="sxt-tab gtm-track-element"
                      data-click-type="tab"
                      data-click-text="Campus"
                    >
                      Campus
                    </label>
                    <input
                      type="radio"
                      className="sxt-input"
                      id="campus-tabs-2"
                      data-tab="2"
                      aria-controls="campus-tabs-panel-2"
                      name="sx-tabs-campus"
                      value="2"
                    />
                    <label
                      htmlFor="campus-tabs-2"
                      className="sxt-tab gtm-track-element"
                      data-click-type="tab"
                      data-click-text="Classrooms"
                    >
                      Classrooms
                    </label>
                    <input
                      type="radio"
                      className="sxt-input"
                      id="campus-tabs-3"
                      data-tab="3"
                      aria-controls="campus-tabs-panel-3"
                      name="sx-tabs-campus"
                      value="3"
                    />
                    <label
                      htmlFor="campus-tabs-3"
                      className="sxt-tab gtm-track-element"
                      data-click-type="tab"
                      data-click-text="Innovation Lab"
                    >
                      Innovation Lab
                    </label>
                    <input
                      type="radio"
                      className="sxt-input"
                      id="campus-tabs-4"
                      data-tab="4"
                      aria-controls="campus-tabs-panel-4"
                      name="sx-tabs-campus"
                      value="4"
                    />
                    <label
                      htmlFor="campus-tabs-4"
                      className="sxt-tab gtm-track-element"
                      data-click-type="tab"
                      data-click-text={"Sports & gym"}
                    >
                      {"Sports & gym"}
                    </label>
                    <input
                      type="radio"
                      className="sxt-input"
                      id="campus-tabs-5"
                      data-tab="5"
                      aria-controls="campus-tabs-panel-5"
                      name="sx-tabs-campus"
                      value="5"
                    />
                    <label
                      htmlFor="campus-tabs-5"
                      className="sxt-tab gtm-track-element"
                      data-click-type="tab"
                      data-click-text={"Fests & events"}
                    >
                      {"Fests & events"}
                    </label>
                  </div>
                </div>
                <div className="sxs-body">
                  <div className="sxt">
                    <div
                      className="sxt-panel sxs-body"
                      id="campus-tabs-panel-1"
                      data-panel="1"
                      role="group"
                      aria-label="Campus"
                    >
                      <div className="sxmo" data-look="tall" data-own-fade="">
                        <div className="sxmo-slot">
                          <figure className="sxmo-tile sxmo-hero">
                            <img
                              src="/images/sst-campus-main-building-pond-1890.webp"
                              srcSet="/images/sst-campus-main-building-pond-960.webp 960w, /images/sst-campus-main-building-pond-1890.webp 1890w"
                              sizes="100vw"
                              alt="The main building beside the campus pond"
                              width={1920}
                              height={1280}
                              loading="lazy"
                              decoding="async"
                            />
                            <figcaption className="sxmo-cap sxfb-cap">Main building</figcaption>
                          </figure>
                          <div
                            className="sxmo-follow"
                            role="group"
                            aria-labelledby="sxmo-follow-aa43a9da-0472-4439-aa19-7cf90555f464"
                            data-sx-mo-overlay=""
                          >
                            <p
                              id="sxmo-follow-aa43a9da-0472-4439-aa19-7cf90555f464"
                              className="sxmo-follow-label"
                            >
                              Follow our journey
                            </p>
                            <a
                              className="sxmo-glass gtm-track-element"
                              href="https://www.instagram.com/scaler_school_of_technology/"
                              target="_blank"
                              rel="noopener noreferrer"
                              data-click-type="social_click"
                              data-click-text="@scaler_school_of_technology"
                            >
                              <InstagramIcon />
                              <span>@scaler_school_of_technology</span>
                              <span className="sxmo-note">Instagram</span>
                            </a>
                            <a
                              className="sxmo-glass gtm-track-element"
                              href="https://www.youtube.com/@ScalerSchoolofTechnology"
                              target="_blank"
                              rel="noopener noreferrer"
                              data-click-type="social_click"
                              data-click-text="@ScalerSchoolofTechnology"
                            >
                              <InstagramIcon />
                              <span>@ScalerSchoolofTechnology</span>
                              <span className="sxmo-note">YouTube</span>
                            </a>
                          </div>
                        </div>
                        <figure className="sxmo-tile" data-area="a" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-classroom-hands-raised-960.webp"
                            srcSet="/images/sst-campus-classroom-hands-raised-960.webp 960w, /images/sst-campus-classroom-hands-raised-1890.webp 1890w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Students raise their hands in a classroom"
                            width={2200}
                            height={1467}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "50% 55%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Classrooms</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="b" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-amphitheatre-1400.webp"
                            srcSet="/images/sst-campus-amphitheatre-800.webp 800w, /images/sst-campus-amphitheatre-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="The campus amphitheatre"
                            width={1920}
                            height={1280}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Amphitheatre</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="d" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-aerial-1280.webp"
                            srcSet="/images/sst-campus-aerial-800.webp 800w, /images/sst-campus-aerial-1280.webp 1280w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Aerial view of the SST campus"
                            width={1280}
                            height={720}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Aerial view</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="e" data-sx-enter="card">
                          <img
                            src="/images/gym-1400.webp"
                            srcSet="/images/gym-800.webp 800w, /images/gym-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="The new campus gym"
                            width={1400}
                            height={933}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">New gym</figcaption>
                        </figure>
                      </div>
                    </div>
                    <div
                      className="sxt-panel sxs-body"
                      id="campus-tabs-panel-2"
                      data-panel="2"
                      role="group"
                      aria-label="Classrooms"
                    >
                      <div className="sxmo" data-look="tall" data-own-fade="">
                        <div className="sxmo-slot">
                          <figure className="sxmo-tile sxmo-hero">
                            <img
                              src="/images/sst-campus-classroom-hands-raised-1890.webp"
                              srcSet="/images/sst-campus-classroom-hands-raised-960.webp 960w, /images/sst-campus-classroom-hands-raised-1890.webp 1890w"
                              sizes="100vw"
                              alt="Students raise their hands in class"
                              width={2200}
                              height={1467}
                              loading="lazy"
                              decoding="async"
                              style={{ "--sxmo-focus": "50% 55%" }}
                            />
                            <figcaption className="sxmo-cap sxfb-cap">Classrooms</figcaption>
                          </figure>
                        </div>
                        <figure className="sxmo-tile" data-area="a" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-classroom-student-explains-1400.webp"
                            srcSet="/images/sst-campus-classroom-student-explains-800.webp 800w, /images/sst-campus-classroom-student-explains-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="A student explains an idea in class"
                            width={1920}
                            height={1280}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "52% 50%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Student-led sessions</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="b" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-classroom-laptop-row-1400.webp"
                            srcSet="/images/sst-campus-classroom-laptop-row-800.webp 800w, /images/sst-campus-classroom-laptop-row-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Students work on laptops in class"
                            width={1920}
                            height={1280}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Coding sessions</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="d" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-classroom-coding-overhead-1400.webp"
                            srcSet="/images/sst-campus-classroom-coding-overhead-800.webp 800w, /images/sst-campus-classroom-coding-overhead-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Students coding at a curved desk"
                            width={1920}
                            height={1280}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Coding labs</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="e" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-classroom-peer-review-1400.webp"
                            srcSet="/images/sst-campus-classroom-peer-review-800.webp 800w, /images/sst-campus-classroom-peer-review-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Two students review work on a laptop"
                            width={1920}
                            height={1280}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "55% 45%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Peer reviews</figcaption>
                        </figure>
                      </div>
                    </div>
                    <div
                      className="sxt-panel sxs-body"
                      id="campus-tabs-panel-3"
                      data-panel="3"
                      role="group"
                      aria-label="Innovation Lab"
                    >
                      <div className="sxmo" data-look="tall" data-own-fade="">
                        <div className="sxmo-slot">
                          <figure className="sxmo-tile sxmo-hero">
                            <img
                              src="/images/lab-build-1890-1890.webp"
                              srcSet="/images/lab-build-1890-960.webp 960w, /images/lab-build-1890-1890.webp 1890w"
                              sizes="100vw"
                              alt="Students building a drone in the Innovation Lab"
                              width={1890}
                              height={1138}
                              loading="lazy"
                              decoding="async"
                            />
                            <figcaption className="sxmo-cap sxfb-cap">Drone building</figcaption>
                          </figure>
                        </div>
                        <figure className="sxmo-tile" data-area="a" data-sx-enter="card">
                          <img
                            src="/images/lab-drone-1400-1400.webp"
                            srcSet="/images/lab-drone-1400-800.webp 800w, /images/lab-drone-1400-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="A student flying a drone"
                            width={1400}
                            height={843}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "60% 50%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Drone testing</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="b" data-sx-enter="card">
                          <img
                            src="/images/csai-lab-students-1400.webp"
                            srcSet="/images/csai-lab-students-800.webp 800w, /images/csai-lab-students-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Students working in the lab"
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Lab work</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="d" data-sx-enter="card">
                          <img
                            src="/images/csai-lab-ai-voice-1400.webp"
                            srcSet="/images/csai-lab-ai-voice-800.webp 800w, /images/csai-lab-ai-voice-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Students presenting an AI voice product"
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Product demos</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="e" data-sx-enter="card">
                          <img
                            src="/images/lab-mentor-1400-1400.webp"
                            srcSet="/images/lab-mentor-1400-800.webp 800w, /images/lab-mentor-1400-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="A mentor reviewing a student project"
                            width={1400}
                            height={843}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "60% 50%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Mentor reviews</figcaption>
                        </figure>
                      </div>
                    </div>
                    <div
                      className="sxt-panel sxs-body"
                      id="campus-tabs-panel-4"
                      data-panel="4"
                      role="group"
                      aria-label={"Sports & gym"}
                    >
                      <div className="sxmo" data-look="tall" data-own-fade="">
                        <div className="sxmo-slot">
                          <figure className="sxmo-tile sxmo-hero">
                            <img
                              src="/images/sst-campus-basketball-fast-break-1890.webp"
                              srcSet="/images/sst-campus-basketball-fast-break-960.webp 960w, /images/sst-campus-basketball-fast-break-1890.webp 1890w"
                              sizes="100vw"
                              alt="Students playing basketball"
                              width={1920}
                              height={1280}
                              loading="lazy"
                              decoding="async"
                            />
                            <figcaption className="sxmo-cap sxfb-cap">Basketball</figcaption>
                          </figure>
                        </div>
                        <figure className="sxmo-tile" data-area="a" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-basketball-layup-sky-wide-1400.webp"
                            srcSet="/images/sst-campus-basketball-layup-sky-wide-800.webp 800w, /images/sst-campus-basketball-layup-sky-wide-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="A student mid-layup on the basketball court"
                            width={2400}
                            height={1600}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "50% 45%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">On the court</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="b" data-sx-enter="card">
                          <img
                            src="/images/gym-1400.webp"
                            srcSet="/images/gym-800.webp 800w, /images/gym-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="The campus gym"
                            width={1600}
                            height={1067}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "45% 60%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">New gym</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="d" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-outdoor-basketball-court-wide-1400.webp"
                            srcSet="/images/sst-campus-outdoor-basketball-court-wide-800.webp 800w, /images/sst-campus-outdoor-basketball-court-wide-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="The outdoor basketball court"
                            width={1920}
                            height={1280}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "55% 55%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Basketball court</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="e" data-sx-enter="card">
                          <img
                            src="/images/sst-campus-jump-shot-scaler-jersey-1400.webp"
                            srcSet="/images/sst-campus-jump-shot-scaler-jersey-800.webp 800w, /images/sst-campus-jump-shot-scaler-jersey-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="A student in an SST jersey after a jump shot"
                            width={1920}
                            height={1280}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "62% 42%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Team SST</figcaption>
                        </figure>
                      </div>
                    </div>
                    <div
                      className="sxt-panel sxs-body"
                      id="campus-tabs-panel-5"
                      data-panel="5"
                      role="group"
                      aria-label={"Fests & events"}
                    >
                      <div className="sxmo" data-look="tall" data-own-fade="">
                        <div className="sxmo-slot">
                          <figure className="sxmo-tile sxmo-hero">
                            <img
                              src="/images/sst-fest-ascent-crowd-1536.webp"
                              srcSet="/images/sst-fest-ascent-crowd-960.webp 960w, /images/sst-fest-ascent-crowd-1536.webp 1536w"
                              sizes="100vw"
                              alt="A crowd of students at the Ascent fest"
                              width={1536}
                              height={1152}
                              loading="lazy"
                              decoding="async"
                              style={{ "--sxmo-focus": "50% 60%" }}
                            />
                            <figcaption className="sxmo-cap sxfb-cap">Ascent fest</figcaption>
                          </figure>
                        </div>
                        <figure className="sxmo-tile" data-area="a" data-sx-enter="card">
                          <img
                            src="/images/sst-fest-ascent-guitarist-1400.webp"
                            srcSet="/images/sst-fest-ascent-guitarist-800.webp 800w, /images/sst-fest-ascent-guitarist-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="A guitarist on stage at the Ascent fest"
                            width={1536}
                            height={1152}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Live music</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="b" data-sx-enter="card">
                          <img
                            src="/images/sst-fest-holi-1278.webp"
                            srcSet="/images/sst-fest-holi-800.webp 800w, /images/sst-fest-holi-1278.webp 1278w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Students covered in colour at Holi"
                            width={1278}
                            height={600}
                            loading="lazy"
                            decoding="async"
                            style={{ "--sxmo-focus": "50% 40%" }}
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Holi</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="d" data-sx-enter="card">
                          <img
                            src="/images/sst-fest-celebration-group-1278.webp"
                            srcSet="/images/sst-fest-celebration-group-800.webp 800w, /images/sst-fest-celebration-group-1278.webp 1278w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Students at a campus celebration"
                            width={1278}
                            height={600}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Campus celebrations</figcaption>
                        </figure>
                        <figure className="sxmo-tile" data-area="e" data-sx-enter="card">
                          <img
                            src="/images/sst-fest-ascent-cheering-1400.webp"
                            srcSet="/images/sst-fest-ascent-cheering-800.webp 800w, /images/sst-fest-ascent-cheering-1400.webp 1400w"
                            sizes="(min-width: 1056px) 44vw, 50vw"
                            alt="Students cheering at the Ascent fest"
                            width={1536}
                            height={1152}
                            loading="lazy"
                            decoding="async"
                          />
                          <figcaption className="sxmo-cap sxfb-cap">Ascent crowd</figcaption>
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-body sxs-after">
            <div className="sxs-ctas">
              <Button
                variant="primary"
                size="lg"
                href="https://www.youtube.com/watch?v=QvZk_ZZniac"
                target="_blank"
                rel="noopener noreferrer"
                data-click-type="cta_click"
                data-click-text="Take a campus tour"
              >
                Take a campus tour
                <Icon name="arrow-up-right-bold" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href="#callback"
                data-click-type="cta_click"
                data-click-text="Talk to a senior"
                data-sx-ctl="form"
                data-form-modal="callback"
                aria-haspopup="dialog"
              >
                Talk to a senior
                <Icon name="arrow-right-bold" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
