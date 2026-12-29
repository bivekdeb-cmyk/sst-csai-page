import { Button } from "../components/Button.jsx";
import { Carousel } from "../components/Carousel.jsx";
import { Icon } from "../components/Icon.jsx";
import { PEERS } from "../data/people.js";

const STATS = [
  ["20,000", "NSET takers"],
  ["5,600", "Interviews"],
  ["792", "Selected"],
  ["3.9%", "Selection rate"],
];

export default function Peers() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="peers"
        aria-labelledby="peers-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="peers"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-split">
            <div className="sxs-aside">
              <p
                data-slot="heading"
                data-size="eyebrow"
                className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand sxs-eyebrow"
              >
                Talented peers
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="peers-title"
              >
                {"Be a Part of a "}
                <span className="h-tail">Highly Selective Cohort.</span>
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                With a 3.9% selection rate, join an elite circle driving 1% growth every day. 21 states, 161
                districts: a rich mix of perspectives, cultures and ideas.
              </p>
              <div className="sxs-ctas">
                <Button
                  variant="secondary"
                  size="md"
                  href="https://www.scaler.com/school-of-technology/alum-directory/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-click-type="cta_click"
                  data-click-text="Student Directory"
                >
                  Student Directory
                  <Icon name="arrow-right-bold" />
                </Button>
              </div>
            </div>
            <div className="sxsg">
              <dl className="sxsg-list" data-look="cards" data-cols="2">
                {STATS.map(([value, label]) => (
                  <div className="sxsg-card" data-sx-enter="card" key={label}>
                    <dt className="sxsg-card-label">{label}</dt>
                    <dd className="sxsg-card-value">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="sxs-body">
            <article className="sxc" data-style="feature_left" data-sx-enter="card">
              <img
                className="sxc-feature-photo"
                src="/images/csai-cohort-960.webp"
                alt="SST students in class"
                loading="lazy"
                decoding="async"
              />
              <div className="sxc-feature-body">
                <p className="sxc-feature-label">Year 2026</p>
                <h3 data-slot="heading" data-size="2" className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink sxc-feature-title">
                  183+ SST students also secured offers from prestigious universities like IITs, NITs, University of
                  Toronto etc.
                </h3>
              </div>
            </article>
            <h3 data-slot="heading" data-size="2" className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink sx-sh sx-sh--2_medium">
              Students who joined us leaving behind prestigious offers
            </h3>
            <Carousel id="peers" what="students" data-phone="rows_2" style={{ "--sxcr-w": "35rem" }}>
              {PEERS.map(({ title, by, text, image }) => (
                <li key={title}>
                  <article className="sxc" data-style="inset_side" data-media="" data-sx-enter="card">
                    <div className="sxc-media" data-brand="sst" data-theme="dark">
                      <img className="sxc-photo" src={image} alt="" loading="lazy" decoding="async" />
                    </div>
                    <div className="sxc-body">
                      <div className="sxc-top">
                        <h4 className="sxc-title">{title}</h4>
                        <p className="sxc-by">{by}</p>
                      </div>
                      <hr className="sxc-rule" />
                      <p className="sxc-text">{text}</p>
                    </div>
                  </article>
                </li>
              ))}
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  );
}
