import { Carousel } from "../components/Carousel.jsx";
import { PersonCard } from "../components/PersonCard.jsx";
import { LEADERS } from "../data/people.js";

export default function Leaders() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="leaders"
        aria-labelledby="leaders-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="leaders"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-headrow" data-space="large_short_phone">
            <div className="sxs-head" data-width="measure">
              <div className="sxs-cell">
                <h2
                  data-slot="heading"
                  data-size="display"
                  className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                  id="leaders-title"
                >
                  {"Built & Delivered By 100+ AI & Tech Leaders"}
                </h2>
              </div>
              <div className="sxs-cell">
                <p
                  data-slot="text"
                  data-tone="secondary"
                  data-size="lg"
                  className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
                >
                  In an age of AI and rapid innovation, traditional programs aren't enough. It's time for a new
                  approach to building the future.
                </p>
              </div>
            </div>
          </div>
          <div className="sxs-body">
            <Carousel id="leaders" what="people" data-layout="two_row" data-people="people" data-phone="row">
              {LEADERS.map((card) => (
                <PersonCard key={card.name} {...card} />
              ))}
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  );
}
