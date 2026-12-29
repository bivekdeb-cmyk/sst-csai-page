import { Carousel } from "../components/Carousel.jsx";
import { StoryCard } from "../components/StoryCard.jsx";
import { STUDENT_STORIES } from "../data/people.js";

export default function Outcomes() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="outcomes"
        aria-labelledby="outcomes-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="outcomes"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-headrow" data-space="small">
            <div className="sxs-head" data-width="full">
              <p
                data-slot="heading"
                data-size="eyebrow"
                className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand sxs-eyebrow"
              >
                Proven outcomes
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="outcomes-title"
                data-tail-break=""
              >
                {"SST students didn't settle for theory. "}
                <span className="h-tail">Here's what they built.</span>
              </h2>
            </div>
          </div>
          <div className="sxs-body" data-rhythm="">
            <Carousel id="outcomes" what="cards">
              {STUDENT_STORIES.map((story) => (
                <StoryCard key={story.title} {...story} />
              ))}
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  );
}
