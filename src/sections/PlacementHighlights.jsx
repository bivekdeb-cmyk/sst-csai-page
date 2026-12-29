import { LogoWall } from "../components/LogoWall.jsx";
import { HIRING_ON_CAMPUS } from "../data/logos.js";
export default function PlacementHighlights() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="placement-highlights"
        aria-labelledby="placement-highlights-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="placement-highlights"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-headrow" data-space="small">
            <div className="sxs-head" data-width="measure">
              <p
                data-slot="heading"
                data-size="eyebrow"
                className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand sxs-eyebrow"
              >
                Placement highlights
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="placement-highlights-title"
                data-tail-break=""
              >
                {"Offers came in, "}
                <span className="h-tail">before the placement season started.</span>
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                Top tech companies that hire from IITs &amp; NITs are already hiring from SST.
              </p>
            </div>
          </div>
          <div className="sxs-body" data-rhythm="">
            <div className="sxob" data-sx-motion="" data-sx-enter="card">
              <div className="sxob-strip" aria-hidden="true">
                <div className="sxm" data-sx-ctl="marquee" style={{ "--sxm-dur": "45s" }}>
                  {Array.from({ length: 14 }, (_, i) => (
                    <span className="sxob-say" key={i}>
                      Placement updates
                    </span>
                  ))}
                </div>
              </div>
              <div className="sxfb-first">
                <img
                  src="/images/sst-anupam-mittal-wide-1180.webp"
                  alt="Anupam Mittal taking a selfie with SST students"
                  width={1180}
                  height={792}
                  loading="lazy"
                  decoding="async"
                />
                <div className="sxfb-first-body">
                  <figure>
                    <figcaption>What Anupam Mittal spoke about SST</figcaption>
                    <blockquote>
                      “SST’s curriculum and culture puts its students ahead of the curve.{" "}
                      <span>The industry needs such talent. I’d love to hire from SST.”</span>
                    </blockquote>
                  </figure>
                  <div className="sxfb-first-stats">
                    <p className="sxob-kicker">First ever placement cycle</p>
                    <ul className="sxfb-stats">
                      <li>
                        <p>
                          ₹46 Lakhs <small>/Annum</small>
                        </p>
                        <p>Highest CTC offered via PPO route</p>
                      </li>
                      <li>
                        <p>₹20.4 L</p>
                        <p>Avg. CTC</p>
                      </li>
                      <li>
                        <p>₹33 L</p>
                        <p>Top 25% avg. CTC</p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <LogoWall title="Companies On campus to hire" logos={HIRING_ON_CAMPUS} rows={1} phoneRows={3} />
          </div>
        </div>
      </section>
    </div>
  );
}
