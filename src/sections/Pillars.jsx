import { Carousel } from "../components/Carousel.jsx";

const PILLARS = [
  {
    image: "/images/sst-pillar-leaders-collage-960.webp",
    alt: "Five tech leaders who mentor SST students",
    title: "Learn from people who've built it",
    text: "Get mentored by the minds behind OpenAI and DeepMind. Learn from 100+ tech leaders who have built products at Google, Meta and PhonePe.",
    footTitle: "Mentors from",
    logos: [
      ["openai", "OpenAI"],
      ["deepmind", "Google DeepMind"],
      ["meta", "Meta"],
      ["microsoft", "Microsoft"],
    ],
  },
  {
    image: "/images/lab-mentor-1400-1400.webp",
    alt: "An industry mentor reviewing a project with SST students in the lab",
    title: "Create with AI/ML from Year 1, alongside industry",
    text: "A curriculum co-built with 100+ tech leaders, updated every six months, and learnt through 50+ hands-on AI projects. One full year is spent in industry.",
    footTitle: "Part of the programme",
    chips: ["1 year in industry", "Real world projects"],
  },
  {
    image: "/images/sst-lab-robot-hand-960.webp",
    alt: "A robotic hand built by a student in the Scaler Innovation Lab",
    title: "Scaler Innovation Lab",
    text: "Build a deep-tech product before you graduate, in the lab incubating a humanoid robot. Backed by a ₹2 Cr+ fund, with labs for AI/ML, AR/VR, drones and IoT.",
    footTitle: "Founded by alumni from",
    logos: [
      ["stanford", "Stanford University"],
      ["nvidia", "NVIDIA"],
      ["amazon", "Amazon"],
      ["google", "Google"],
    ],
  },
  {
    image: "/images/sst-openenv-hackathon-crowd-wide-960.webp",
    alt: "Students cheering at the Meta OpenEnv hackathon on the SST campus",
    title: "Build with the world's top tech companies",
    text: "Students excelled at Meta, Google and Wispr Flow hackathons held at campus, and 14 more made it to Google Summer of Code 2026. All before graduating.",
    footTitle: "Hackathons with",
    logos: [
      ["meta", "Meta"],
      ["hugging-face", "Hugging Face"],
      ["pytorch", "PyTorch"],
      ["wispr-flow", "Wispr Flow"],
    ],
  },
  {
    image: "/images/sst-campus-students-walking-960.webp",
    alt: "SST students walking on campus",
    title: "Offers Before Graduation",
    text: "With an average package of ₹20.4 LPA, they started their careers early, and nearly all of them had already interned, some as far as Singapore and New York.",
    footTitle: "Offers from",
    logos: [
      ["amazon", "Amazon"],
      ["rippling", "Rippling"],
      ["jiohotstar", "JioHotstar"],
      ["swiggy", "Swiggy"],
    ],
  },
  {
    image: "/images/sst-tushar-samsung-solve-960.webp",
    alt: "Tushar Shaw, winner of the Samsung Solve for Tomorrow grant",
    title: "Study with the 3.9% who got in",
    text: "180+ students also held offers from top universities in India and abroad, and chose SST. They come from 21 states and 161 districts across India.",
    footTitle: "Students also held offers from",
    logos: [
      ["univ-toronto", "University of Toronto"],
      ["univ-sydney", "University of Sydney"],
      ["univ-buffalo", "University at Buffalo"],
      ["univ-heriot-watt", "Heriot-Watt University"],
    ],
  },
];

// Height per logo in px at full card width, from its proportions, so different marks look the same size.
const LOGO_HEIGHT = {
  openai: 15.5,
  deepmind: 14,
  meta: 14,
  microsoft: 15,
  stanford: 21,
  nvidia: 14,
  amazon: 19,
  google: 19,
  "hugging-face": 16,
  pytorch: 17,
  "wispr-flow": 12.5,
  rippling: 11,
  jiohotstar: 19,
  swiggy: 18,
  "univ-toronto": 26,
  "univ-sydney": 25,
  "univ-buffalo": 28,
  "univ-heriot-watt": 27,
};

export default function Pillars() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="pillars"
        aria-labelledby="pillars-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="pillars"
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
                Six pillars
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="pillars-title"
              >
                What makes CS at SST different.
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                How you learn, build and grow at SST!
              </p>
            </div>
          </div>
          <div className="sxs-body">
            <Carousel id="pillars" data-pillars="" style={{ "--sxcr-w": "30rem" }}>
                {PILLARS.map((pillar) => (
                  <li key={pillar.title}>
                    <article className="sxc sxfb-pillar" data-style="pillar" data-sx-enter="card">
                      <div className="sxc-pl-media">
                        <img
                          src={pillar.image}
                          alt={pillar.alt}
                          width={960}
                          height={540}
                          loading="lazy"
                          decoding="async"
                          style={{ "--sxc-focus": pillar.focus }}
                        />
                      </div>
                      <div className="sxc-pl-body">
                        <h3 className="sxc-pl-title">{pillar.title}</h3>
                        <p className="sxc-pl-text">{pillar.text}</p>
                      </div>
                      <div className="sxc-pl-foot">
                        <p>{pillar.footTitle}</p>
                        <ul data-kind={pillar.logos ? "logos" : "chips"}>
                          {pillar.chips?.map((chip) => (
                            <li className="sxc-pl-chip" key={chip}>
                              {chip}
                            </li>
                          ))}
                          {pillar.logos?.map(([file, name]) => (
                            <li key={file}>
                              <img
                                src={`/images/logos/${file}.webp`}
                                alt={name}
                                style={{ "--logo-h": LOGO_HEIGHT[file] }}
                                loading="lazy"
                                decoding="async"
                              />
                            </li>
                          ))}
                        </ul>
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
