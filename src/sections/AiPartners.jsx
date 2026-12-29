import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

export default function AiPartners() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="ai-partners"
        aria-labelledby="ai-partners-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="ai-partners"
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
                AI partners
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="ai-partners-title"
              >
                The companies shaping AI are part of campus life at SST
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                Our students don't wait for a first job to work with the latest AI. They learn it by building at
                hackathons and programmes run with Google, Meta, Hugging Face and Wispr Flow.
              </p>
            </div>
            <div className="sxs-head-aside">
              <div className="sxs-ctas">
                <Button
                  variant="secondary"
                  size="md"
                  href="https://www.scaler.com/school-of-technology/events/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-click-type="cta_click"
                  data-click-text="See events"
                >
                  See events
                  <Icon name="arrow-up-right-bold" />
                </Button>
              </div>
            </div>
          </div>
          <div className="sxs-body">
            <div className="sxcr" data-layout="grid" data-columns="4" data-phone="row" data-sx-bleed="">
              <ul className="sxcr-track">
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-openenv-hackathon-crowd-960.webp"
                        alt=""
                        width={1600}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        style={{ "--sxc-focus": "50% 35%" }}
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">India's first OpenEnv Hackathon</h3>
                      <p className="sxc-text">We partnered with Meta and Hugging Face to bring 70,000+ developers together to build environments that train AI agents.</p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-wispr-flow-hackathon-winners-960.webp"
                        alt=""
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Nation’s Debut Voice First Hackathon</h3>
                      <p className="sxc-text">With Wispr Flow, we invited the country to build voice-first products. 5,000+ teams submitted their ideas, and 15 winners shared ₹30 lakh.</p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-google-startup-school-960.webp"
                        alt=""
                        width={960}
                        height={570}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Startup School with Google for Startups</h3>
                      <p className="sxc-text">More than 27,000 learners joined the programme we created with Google to turn early ideas into AI prototypes.</p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-story-meta-hacker-cup-960.webp"
                        alt=""
                        width={978}
                        height={573}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">SST coders at Meta Hacker Cup</h3>
                      <p className="sxc-text">Five of our students took on programmers from around the world and finished in the global top 1,600.</p>
                    </div>
                  </article>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
