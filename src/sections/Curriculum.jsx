import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon.jsx";
import { YEARS } from "../data/curriculum.js";

const ICONS = ["cube", "code", "target", "buildings"];
const TRACK_ICONS = ["track-a", "track-b", "track-c"];

function Glyph({ name }) {
  return <span className="sxfb-ico" style={{ "--ico": `url(/images/icons/${name}.svg)` }} aria-hidden="true" />;
}

// Desktop shows one year beside a sticky year list; phones and tablets show an accordion.
export default function Curriculum() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(() => new Set([0]));
  const root = useRef(null);

  const choose = (i) => {
    setActive(i);
    const top = root.current.getBoundingClientRect().top;
    if (top < 0) root.current.scrollIntoView({ block: "start" });
  };
  const toggle = (i) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(i)) next.add(i);
      return next;
    });

  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="curriculum"
        aria-labelledby="curriculum-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="curriculum"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-headrow sxcu-head" data-space="large">
            <div className="sxs-head" data-width="measure">
              <p
                data-slot="heading"
                data-size="eyebrow"
                className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand sxs-eyebrow"
              >
                From beginner to SDE-2 in 4 years.
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="curriculum-title"
              >
                Future-Proof Curriculum
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                A rigorous, 4-year residential program broken down into four distinct phases
              </p>
            </div>
          </div>
          <div className="sxs-body">
            <div className="sxcu" ref={root}>
              <div className="sxcu-nav" role="group" aria-label="Choose a year">
                {YEARS.map((year, i) => (
                  <button
                    type="button"
                    key={year.id}
                    className="sxcu-year gtm-track-element"
                    data-on={i === active ? "" : undefined}
                    aria-pressed={i === active}
                    aria-controls={`curriculum-${year.id}`}
                    data-click-type="curriculum_year"
                    data-click-text={year.title}
                    onClick={() => choose(i)}
                  >
                    <YearLabel year={year} index={i} />
                  </button>
                ))}
              </div>
              <div className="sxcu-years">
                {YEARS.map((year, i) => (
                  <div
                    className="sxcu-item"
                    key={year.id}
                    data-active={i === active ? "" : undefined}
                    data-open={open.has(i) ? "" : undefined}
                  >
                    <button
                      type="button"
                      className="sxcu-year sxcu-toggle gtm-track-element"
                      data-on={open.has(i) ? "" : undefined}
                      aria-expanded={open.has(i)}
                      aria-controls={`curriculum-${year.id}`}
                      data-click-type="curriculum_year"
                      data-click-text={year.title}
                      onClick={() => toggle(i)}
                    >
                      <YearLabel year={year} index={i} />
                      <span className="sxcu-sign" aria-hidden="true" />
                    </button>
                    <div className="sxcu-panel" id={`curriculum-${year.id}`}>
                      <h3 className="sxcu-title">{year.title}</h3>
                      <p className="sxcu-intro">{year.intro}</p>
                      {year.tracks ? <Tracks year={year} /> : <Block {...year} />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function YearLabel({ year, index }) {
  const [, name] = year.title.split(" : ");
  return (
    <>
      <span className="sxcu-tile">
        <Glyph name={ICONS[index]} />
      </span>
      <span className="sxcu-label">
        <small>Year {index + 1}</small>
        <span>{name}</span>
      </span>
    </>
  );
}

function Tracks({ year }) {
  const [active, setActive] = useState(0);
  const track = year.tracks[active];
  return (
    <>
      <h4 className="sxcu-bar">{year.tracksIntro}</h4>
      <div className="sxcu-tracks" role="group" aria-label="Year 3 tracks">
        {year.tracks.map(({ label, short, title }, i) => (
          <button
            type="button"
            key={label}
            aria-pressed={i === active}
            className="gtm-track-element"
            data-click-type="tab"
            data-click-text={title}
            onClick={() => setActive(i)}
          >
            <span className="sxcu-long">{label}</span>
            <span className="sxcu-short">{short}</span>
          </button>
        ))}
      </div>
      <div className="sxcu-track" key={track.label}>
        <h4 className="sxcu-track-title">
          <span className="sxcu-track-tile">
            <Glyph name={TRACK_ICONS[active]} />
          </span>
          {track.title}
        </h4>
        {track.note && <p className="sxcu-note">{track.note}</p>}
        <p className="sxcu-intro">{track.intro}</p>
        <Block {...track} />
      </div>
    </>
  );
}

function Block({ projectsTitle = "Real-world projects you'll work on:", projects, tools, skills, terms, outcome }) {
  return (
    <>
      <h4 className="sxcu-bar">{projectsTitle}</h4>
      <Projects items={projects} />
      {tools && (
        <>
          <h4 className="sxcu-bar">Tools you’ll use</h4>
          <Chips items={tools} />
        </>
      )}
      {skills && (
        <>
          <h4 className="sxcu-bar">Skills you’ll build</h4>
          <Chips items={skills} />
        </>
      )}
      <details className="sxcu-subjects">
        <summary className="gtm-track-element" data-click-type="curriculum_subjects" data-click-text="View Subject List">
          <Glyph name="book" />
          <span>View Subject List</span>
          <Glyph name="chevrons" />
        </summary>
        <div className="sxcu-terms">
          {terms.map(([term, subjects]) => (
            <div key={term}>
              <p>{term}</p>
              <ol>
                {subjects.map((subject) => (
                  <li key={subject}>{subject}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </details>
      {outcome && (
        <div className="sxcu-outcome">
          <h4 className="sxcu-bar">Outcome</h4>
          <p>{outcome}</p>
        </div>
      )}
    </>
  );
}

function Projects({ items }) {
  const list = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = list.current;
    const update = () =>
      setEdge({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 2 });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  const move = (direction) => {
    const el = list.current;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (el.firstElementChild.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <div className="sxcu-projects">
      <ul ref={list}>
        {items.map((project) => (
          <li key={project.title}>
            <img src={project.image} alt="" loading="lazy" decoding="async" />
            <h5>{project.title}</h5>
            {project.text && <p>{project.text}</p>}
          </li>
        ))}
      </ul>
      <button type="button" data-side="prev" aria-label="Previous projects" hidden={edge.start} onClick={() => move(-1)}>
        <Icon name="caret-left-bold" />
      </button>
      <button type="button" data-side="next" aria-label="Next projects" hidden={edge.end} onClick={() => move(1)}>
        <Icon name="caret-right-bold" />
      </button>
    </div>
  );
}

function Chips({ items }) {
  return (
    <ul className="sxcu-chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
