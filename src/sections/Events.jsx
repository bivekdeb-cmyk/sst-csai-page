import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

export default function Events() {
  return (
    <div className="tn tn-dark" data-section-tone="dark" data-brand="sst" data-theme="dark">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24 sxs-tight"
        id="events"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="events"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-body" data-rhythm="">
            <article className="sxc" data-style="feature_left">
              <img
                className="sxc-feature-photo"
                src="/images/sst-campus-students-campus-entrance-960.webp"
                alt="SST students at the campus entrance"
                width={1920}
                height={1280}
                loading="lazy"
                decoding="async"
              />
              <div className="sxc-feature-body">
                <p className="sxc-feature-label">Webinars and campus tours</p>
                <h3
                  data-slot="heading"
                  data-size="2"
                  className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink sxc-feature-title"
                >
                  Meet us live before you apply
                </h3>
                <p className="sxc-feature-line">
                  Join a free webinar or a campus tour. The events page always has the current dates.
                </p>
              </div>
            </article>
            <div className="sxs-ctas">
              <Button
                variant="secondary"
                size="lg"
                href="https://www.scaler.com/school-of-technology/events/"
                target="_blank"
                rel="noopener noreferrer"
                data-click-type="cta_click"
                data-click-text="See upcoming events"
              >
                See upcoming events
                <Icon name="arrow-up-right-bold" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
