import { Carousel } from "../components/Carousel.jsx";
import { PersonCard } from "../components/PersonCard.jsx";
import { INTERNS } from "../data/people.js";

export default function Internships() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="internships"
        aria-labelledby="internships-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="internships"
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
                Internship + PPO highlights
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="internships-title"
              >
                {"Meet the students "}
                <span className="h-tail">behind the offers.</span>
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                Internships, pre-placement offers and full-time roles from our first batch.
              </p>
            </div>
          </div>
          <div className="sxs-body">
            <Carousel id="internships" what="people" data-layout="two_row" data-people="people" data-phone="rows_2">
              {INTERNS.map((card) => (
                <PersonCard key={card.name} {...card} />
              ))}
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  );
}
