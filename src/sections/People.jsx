import { Carousel } from "../components/Carousel.jsx";
import { PersonCard } from "../components/PersonCard.jsx";
import { FACULTY } from "../data/people.js";

export default function People() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="people"
        aria-labelledby="people-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="people"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-headrow" data-space="large_short_phone">
            <div className="sxs-head" data-width="measure">
              <p
                data-slot="heading"
                data-size="eyebrow"
                className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand sxs-eyebrow"
              >
                Faculty
              </p>
              <div className="sxs-cell">
                <h2
                  data-slot="heading"
                  data-size="display"
                  className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                  id="people-title"
                >
                  {"Learn from engineers "}
                  <span className="h-tail">who've built at Google and Microsoft.</span>
                </h2>
              </div>
              <div className="sxs-cell">
                <p
                  data-slot="text"
                  data-tone="secondary"
                  data-size="lg"
                  className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
                >
                  Our faculty teach what they have built and shipped from their years of industry experience.
                </p>
              </div>
            </div>
          </div>
          <div className="sxs-body">
            <Carousel id="people" what="people">
              {FACULTY.map((card) => (
                <PersonCard key={card.name} {...card} />
              ))}
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  );
}
