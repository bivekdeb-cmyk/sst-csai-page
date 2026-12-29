import { Icon } from "../components/Icon.jsx";

export default function Highlights() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="highlights"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="highlights"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-body">
            <div className="sxsg">
              <dl className="sxsg-list" data-look="cards" data-cols="4" data-icons="">
                <div className="sxsg-card" data-sx-enter="card">
                  <dt className="sxsg-card-term">
                    <span className="sxsg-card-icon">
                      <Icon name="toolbox" />
                    </span>
                    <span className="sxsg-card-label" data-on="wide">AI/ML from Year 1, shaped by Scaler AI Labs</span>
                    <span className="sxsg-card-label" data-on="phone">AI/ML from Year 1, by Scaler AI Labs</span>
                  </dt>
                  <dd className="sxsg-card-value">Learn by Building</dd>
                </div>
                <div className="sxsg-card" data-sx-enter="card">
                  <dt className="sxsg-card-term">
                    <span className="sxsg-card-icon">
                      <Icon name="rocket-launch" />
                    </span>
                    <span className="sxsg-card-label" data-on="wide">India’s only UG deep-tech lab with funding support</span>
                    <span className="sxsg-card-label" data-on="phone">India’s only funded UG deep-tech lab</span>
                  </dt>
                  <dd className="sxsg-card-value">Industry-led Lab</dd>
                </div>
                <div className="sxsg-card" data-sx-enter="card">
                  <dt className="sxsg-card-term">
                    <span className="sxsg-card-icon">
                      <Icon name="map-pin" />
                    </span>
                    <span className="sxsg-card-label" data-on="wide">20 acre residential campus in India's Silicon Valley</span>
                    <span className="sxsg-card-label" data-on="phone">20 acre campus in India's Silicon Valley</span>
                  </dt>
                  <dd className="sxsg-card-value">Bengaluru</dd>
                </div>
                <div className="sxsg-card" data-sx-enter="card">
                  <dt className="sxsg-card-term">
                    <span className="sxsg-card-icon">
                      <Icon name="users-three" />
                    </span>
                    <span className="sxsg-card-label">Talented peers, selected in 2026</span>
                  </dt>
                  <dd className="sxsg-card-value">Only 3.9% Got In</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
