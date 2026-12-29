import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

export default function PlacementStories() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24 sxs-continue"
        id="placement-stories"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="placement-stories"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-body">
            <div className="sxob" data-sx-motion="" data-sx-enter="card">
              <div className="sxob-strip" aria-hidden="true">
                <div className="sxm" data-sx-ctl="marquee" style={{ "--sxm-dur": "45s" }}>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                  <span className="sxob-say">PPO + Internship Highlights</span>
                </div>
              </div>
              <div className="sxob-bento">
                <dl className="sxob-figs">
                  <div className="sxob-fig" data-lead="">
                    <dt>
                      <span>Average CTC</span>
                      <small>Class of 2027</small>
                    </dt>
                    <dd>₹20.4 L</dd>
                  </div>
                  <div className="sxob-fig">
                    <dt>
                      <span>Students hired by JioHotstar</span>
                    </dt>
                    <dd>25+</dd>
                  </div>
                  <div className="sxob-fig">
                    <dt>
                      <span>Interns converted to full-time roles</span>
                      <small>At AiStudio and Tasket</small>
                    </dt>
                    <dd>10</dd>
                  </div>
                  <div className="sxob-fig">
                    <dt>
                      <span>International internships</span>
                    </dt>
                    <dd>12+</dd>
                  </div>
                  <div className="sxob-fig">
                    <dt>
                      <span>Highest monthly stipend</span>
                      <small>In just 2nd year</small>
                    </dt>
                    <dd>₹2L</dd>
                  </div>
                  <div className="sxob-fig">
                    <dt>
                      <span>Hiring on campus</span>
                      <small>**Placement season ongoing</small>
                    </dt>
                    <dd>100+</dd>
                  </div>
                </dl>
                <article className="sxob-press">
                  <div className="sxob-top">
                    <span className="sxob-kicker">Internship report 2026</span>
                    <span className="sxob-date">Audited by B2K</span>
                  </div>
                  <h3 className="sxob-title">96% of students secured internships by their 2nd year.</h3>
                  <div className="sxob-story">
                    <img
                      className="sxob-photo"
                      src="/images/sst-campus-cohort-amphitheatre-960.webp"
                      alt="SST students in the campus amphitheatre"
                      loading="lazy"
                      decoding="async"
                    />
                    <p className="sxob-text">
                      Read how our first batch turned internships into offers before the placement season
                      began.
                    </p>
                  </div>
                  <div className="sxob-foot">
                    <Button
                      variant="primary"
                      size="md"
                      className="sxob-cta"
                      href="#"
                      data-click-type="cta_click"
                      data-click-text="Download internship report"
                      data-sx-ctl="form"
                      data-form-modal="placement-report"
                      aria-haspopup="dialog"
                    >
                      Download internship report
                      <Icon name="download-simple-bold" />
                    </Button>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
