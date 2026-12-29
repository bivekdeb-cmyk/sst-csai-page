import { Icon } from "../components/Icon.jsx";

export default function Clubs() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="clubs"
        aria-labelledby="clubs-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="clubs"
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
                Student clubs
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="clubs-title"
              >
                {"Find your people. "}
                <span className="h-tail">Build with them.</span>
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                Student-run clubs for coding, AI, open source, robotics and startups.
              </p>
            </div>
          </div>
          <div className="sxs-body">
            <div className="sxcr" data-layout="row" data-phone="row" data-sx-bleed="" data-sx-ctl="row">
              <ul className="sxcr-track">
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-campus-classroom-coding-overhead-960.webp"
                        alt=""
                        width={1920}
                        height={1280}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Competitive Programming</h3>
                      <p className="sxc-text">9 ICPC 2026 regional spots.</p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-campus-students-laptops-atrium-960.webp"
                        alt=""
                        width={2200}
                        height={1467}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">AI/ML</h3>
                      <p className="sxc-text">
                        Hackathons, Kaggle competitions, paper discussions and hands-on projects.
                      </p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-campus-student-laptop-amphitheatre-960.webp"
                        alt=""
                        width={1920}
                        height={1280}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Open Source</h3>
                      <p className="sxc-text">
                        Real codebases and global programmes like Google Summer of Code.
                      </p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/csai-lab-robot-hand-960.webp"
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Robotics</h3>
                      <p className="sxc-text">
                        Humanoids and robotic arms, built with mentors from industry.
                      </p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-campus-students-team-huddle-960.webp"
                        alt=""
                        width={1920}
                        height={1280}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Entrepreneurship</h3>
                      <p className="sxc-text">Supermentor sessions, pitch events and business challenges.</p>
                    </div>
                  </article>
                </li>
              </ul>
              <div className="sxcr-nav-wrap">
                <div className="sxcr-nav-frame">
                  <div className="sxcn" data-what="cards">
                    <button
                      type="button"
                      className="sxcn-arrow gtm-track-element"
                      data-side="prev"
                      aria-label="Previous cards"
                      hidden
                      data-click-type="carousel_prev"
                      data-click-text="Previous cards"
                    >
                      <Icon name="caret-left-bold" />
                    </button>
                    <div
                      className="sxcn-dots"
                      role="group"
                      aria-label="Choose cards"
                      id="clubs-dots"
                      hidden
                    />
                    <button
                      type="button"
                      className="sxcn-arrow gtm-track-element"
                      data-side="next"
                      aria-label="Next cards"
                      hidden
                      data-click-type="carousel_next"
                      data-click-text="Next cards"
                    >
                      <Icon name="caret-right-bold" />
                    </button>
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
