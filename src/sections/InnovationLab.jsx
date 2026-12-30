import { Button } from "../components/Button.jsx";
import { Carousel } from "../components/Carousel.jsx";
import { Icon } from "../components/Icon.jsx";

const LABS = [
  ["Robotics Lab", "lab-robotics"],
  ["AI/ML Lab", "lab-ai"],
  ["AR/VR Lab", "lab-vr"],
  ["Drone Tech Lab", "lab-drone"],
  ["IoT Lab", "lab-iot"],
];

const STATS = [
  ["20+", "startups incubated"],
  ["₹400 Cr+", "combined value"],
  ["$3M+", "raised"],
  ["10+", "founded by SST students"],
];

const ALUMNI = [
  ["stanford", "Stanford University"],
  ["nvidia", "NVIDIA"],
  ["amazon", "Amazon"],
  ["google", "Google"],
];

const INCUBATED = [
  {
    name: "xSpecies AI",
    kicker: "Robotics",
    by: "By Srikanth V",
    text: "Building embodied intelligence (humanoid robots) to operate safely in homes, retail, healthcare and logistics.",
    href: "https://www.xspecies.ai/",
    image: "sst-lab-xspecies-humanoid-960",
    focus: "100% 50%",
    phoneFocus: "44% 50%",
  },
  {
    name: "NeoSapien",
    kicker: "AI wearables",
    text: "An AI-native wearable pendant, featured on Shark Tank India.",
    href: "https://www.hindustantimes.com/genesis/scaler-innovation-lab-incubated-ai-wearable-tech-startup-neosapien-raises-2mn-seed-funding-101767074236219.html",
    image: "sst-neosapien-shark-tank-960",
    alt: "NeoSapien founders pitching on Shark Tank India",
    focus: "28% 50%",
    phoneFocus: "12% 50%",
    sharkTank: true,
  },
  {
    name: "Gahan AI",
    kicker: "Deep tech",
    by: "By Sohini Hazra & Pallab Maji",
    text: "Full Stack 360 RADAR: automotive-grade mmWave perception for ADAS, smart infrastructure and industrial automation, engineered for Indian roads.",
    href: "https://gahanai.com/",
    image: "generic-car-sensors-960",
  },
  {
    name: "Antimattr",
    kicker: "AI wearables",
    by: "By Sridipto Ghosh & Sirsho Chakraborty",
    text: "MattrPods: an AI-powered audio wearable with a modular camera for hands-free ambient computing.",
    href: "https://www.antimattr.one/",
    image: "generic-wireless-earbuds-960",
  },
  {
    name: "Maximem",
    kicker: "AI memory",
    by: "By Gaurav Dadhich",
    text: "An encrypted memory layer, so the agents you build and the AI you use can finally remember.",
    href: "https://www.maximem.ai/",
    image: "incubated-maximem-synap-960",
    alt: "Diagram of Maximem's Synap memory layer connecting to AI agent tools",
    focus: "0% 50%",
  },
  {
    name: "Handa Uncle",
    kicker: "Fintech",
    by: "By Ravi Handa, Vikas Bansal & Madhuker Priyesh",
    text: "India's AI-powered personal finance platform, with unbiased guidance that puts users first, not commissions.",
    href: "https://www.handauncle.com/",
    image: "incubated-handa-uncle-app-960",
    alt: "The Handa Uncle app showing a retirement plan",
    focus: "50% 0%",
  },
  {
    name: "Lemnisca Bio Tech",
    kicker: "Biotech",
    by: "By Dr Pushkar & Dr Shilpa",
    text: "AI that predicts whether small bioreactor formulations will stay stable at large-scale production.",
    href: "https://www.lemnisca.bio/",
    image: "incubated-lemnisca-bioreactor-960",
  },
];

export default function InnovationLab() {
  return (
    <div className="tn tn-dark" data-section-tone="dark" data-brand="sst" data-theme="dark">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24 sxs-breath"
        id="innovation-lab"
        aria-labelledby="innovation-lab-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="innovation-lab"
        data-stage=""
      >
        <div className="sxs-track" data-sx-ctl="moment">
          <div className="sxs-stage">
            <div
              data-slot="container"
              data-width="default"
              className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max) sxs-frame"
            >
              <div className="sxs-headrow" data-space="large">
                <div className="sxs-head" data-width="balanced_wide">
                  <p
                    data-slot="heading"
                    data-size="eyebrow"
                    className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand sxs-eyebrow"
                  >
                    Innovation Lab
                  </p>
                  <h2
                    data-slot="heading"
                    data-size="display"
                    className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                    id="innovation-lab-title"
                  >
                    {"Build your deep-tech startup "}
                    <span className="h-tail">before you graduate!</span>
                  </h2>
                </div>
              </div>
              <div className="sxs-body">
                <div className="sxsg">
                  <ul className="sxsg-list" data-look="hairline_row" data-cols="4" data-sx-enter="card">
                    {STATS.map(([value, label]) => (
                      <li className="sxsg-hl" key={label}>
                        <p className="sxsg-hl-value">{value}</p>
                        <p className="sxsg-hl-label">{label}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sxmo" data-look="compact" data-own-fade="">
                  <div className="sxmo-slot">
                    <figure className="sxmo-tile sxmo-hero">
                      <img
                        src="/images/lab-build-1890-1890.webp"
                        srcSet="/images/lab-build-1890-960.webp 960w, /images/lab-build-1890-1890.webp 1890w"
                        sizes="100vw"
                        alt="Five students assembling a drone at a workbench"
                        width={1890}
                        height={1138}
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                  </div>
                  <figure className="sxmo-tile" data-area="a" data-sx-enter="card">
                    <img
                      src="/images/sst-lab-ideas-display-1020.webp"
                      srcSet="/images/sst-lab-ideas-display-800.webp 800w, /images/sst-lab-ideas-display-1020.webp 1020w"
                      sizes="(min-width: 1056px) 44vw, 50vw"
                      alt="A student presents ideas on a display"
                      width={1020}
                      height={1234}
                      loading="lazy"
                      decoding="async"
                      style={{ "--sxmo-focus": "40% 50%" }}
                    />
                  </figure>
                  <figure className="sxmo-tile" data-area="b" data-sx-enter="card">
                    <img
                      src="/images/sst-lab-02-team-1360.webp"
                      srcSet="/images/sst-lab-02-team-800.webp 800w, /images/sst-lab-02-team-1360.webp 1360w"
                      sizes="(min-width: 1056px) 44vw, 50vw"
                      alt="A student team at work in Lab 02"
                      width={1360}
                      height={800}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <figure className="sxmo-tile" data-area="d" data-sx-enter="card">
                    <img
                      src="/images/lab-drone-1400-1400.webp"
                      srcSet="/images/lab-drone-1400-800.webp 800w, /images/lab-drone-1400-1400.webp 1400w"
                      sizes="(min-width: 1056px) 44vw, 50vw"
                      alt="A student flying a drone outdoors"
                      width={1400}
                      height={843}
                      loading="lazy"
                      decoding="async"
                      style={{ "--sxmo-focus": "60% 50%" }}
                    />
                  </figure>
                  <figure className="sxmo-tile" data-area="e" data-sx-enter="card">
                    <img
                      src="/images/sst-lab-3d-printer-1012.webp"
                      srcSet="/images/sst-lab-3d-printer-800.webp 800w, /images/sst-lab-3d-printer-1012.webp 1012w"
                      sizes="(min-width: 1056px) 44vw, 50vw"
                      alt="Two students working with a 3D printer"
                      width={1012}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-body sxs-after" data-rhythm="">
            <h3
              data-slot="heading"
              data-size="2"
              className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink sx-sh sx-sh--2_medium"
            >
              10+ startups founded by SST students.
            </h3>
            <div className="sxcr" data-layout="row" data-phone="row" data-sx-bleed="" data-sx-ctl="row">
              <ul className="sxcr-track">
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-story-trackaroo-960.webp"
                        alt=""
                        width={1012}
                        height={604}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Trackaroo</h3>
                      <p className="sxc-text">
                        A dealership management platform with clients like Tata and Ather.
                      </p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-story-ather-labs-960.webp"
                        alt=""
                        width={984}
                        height={508}
                        loading="lazy"
                        decoding="async"
                        style={{ "--sxc-focus": "50% 30%" }}
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">AetherLabs</h3>
                      <p className="sxc-text">
                        Flow, an AI-powered insurance operating system for agents and brokers. Founders Advith
                        and Arsh have crossed ₹2L+ MRR.
                      </p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/slide-16_9-16-960.webp"
                        alt=""
                        width={3840}
                        height={2160}
                        loading="lazy"
                        decoding="async"
                        style={{ "--sxc-focus": "50% 30%" }}
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Ninad AI</h3>
                      <p className="sxc-text">
                        A full-duplex AI speech engine powering real-time, human-like voice interactions.
                      </p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/slide-16_9-18-960.webp"
                        alt=""
                        width={3840}
                        height={2160}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Orchy</h3>
                      <p className="sxc-text">
                        A voice AI concierge that brings the people, the place and the plan together.
                      </p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/generic-laptop-code-960.webp"
                        alt=""
                        width={1200}
                        height={675}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Supymem</h3>
                      <p className="sxc-text">
                        An AI operating system that helps a team of AI agents run business workflows together.
                      </p>
                    </div>
                  </article>
                </li>
              </ul>
              <div className="sxcr-nav-wrap">
                <div className="sxcr-nav-frame">
                  <div className="sxcn" data-what="cards">
                    <button
                      type="button"
                      className="sxcn-arrow gtm-track-element"
                      data-side="prev"
                      aria-label="Previous cards"
                      hidden
                      data-click-type="carousel_prev"
                      data-click-text="Previous cards"
                    >
                      <Icon name="caret-left-bold" />
                    </button>
                    <div
                      className="sxcn-dots"
                      role="group"
                      aria-label="Choose cards"
                      id="innovation-lab-dots"
                      hidden
                    />
                    <button
                      type="button"
                      className="sxcn-arrow gtm-track-element"
                      data-side="next"
                      aria-label="Next cards"
                      hidden
                      data-click-type="carousel_next"
                      data-click-text="Next cards"
                    >
                      <Icon name="caret-right-bold" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <article className="sxfb-labs" data-sx-enter="card">
              <img
                className="sxfb-labs-photo"
                src="/images/sst-lab-student-robotics-960.webp"
                alt="A student building a robotic hand in the Innovation Lab"
                width="960"
                height="565"
                loading="lazy"
                decoding="async"
              />
              <div className="sxfb-labs-body">
                <div>
                  <h3 className="sxc-title">5+ hi-tech labs</h3>
                  <p className="sxc-text">
                    Powering deep-tech startups building cutting-edge AI, including India’s first humanoid robot, now
                    incubated in SST's Innovation Lab.
                  </p>
                </div>
                <ul className="sxfb-lab-list">
                  {LABS.map(([name, icon]) => (
                    <li key={name}>
                      <span className="sxfb-lab-icon">
                        <span className="sxfb-ico" style={{ "--ico": `url(/images/icons/${icon}.svg)` }} aria-hidden="true" />
                      </span>
                      {name}
                    </li>
                  ))}
                </ul>
                <div className="sxfb-alumni">
                  <p>Founded by alumni from</p>
                  <ul>
                    {ALUMNI.map(([src, alt]) => (
                      <li key={alt}>
                        <img src={`/images/logos/${src}.webp`} alt={alt} loading="lazy" decoding="async" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
            <div className="sxfb-fund" data-sx-enter="card">
              <img
                src="/images/sst-campus-classroom-student-presents-960.webp"
                alt="A student standing to present an idea in class"
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3 className="sxc-title">₹2 Crore+ Dedicated Fund</h3>
                <p className="sxc-text">
                  Enabling students to turn bold ideas into venture-backed companies with institutional support.
                </p>
              </div>
            </div>
            <h3
              data-slot="heading"
              data-size="2"
              className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink sx-sh sx-sh--2_medium"
            >
              Incubated at the Lab.
            </h3>
            <Carousel id="incubated" what="startups" data-phone="rows_2" data-stack="">
              {INCUBATED.map((startup) => (
                <li key={startup.name}>
                  <article className="sxc" data-style="inset_side" data-media="" data-sx-enter="card">
                    <div className="sxc-media" data-brand="sst" data-theme="dark">
                      <img
                        className="sxc-photo"
                        src={`/images/${startup.image}.webp`}
                        alt={startup.alt ?? ""}
                        loading="lazy"
                        decoding="async"
                        style={{ "--sxc-focus": startup.focus, "--sxc-focus-phone": startup.phoneFocus }}
                      />
                      {startup.sharkTank && (
                        <img className="sxfb-shark" src="/images/shark-tank-india.png" alt="Shark Tank India" loading="lazy" />
                      )}
                    </div>
                    <div className="sxc-body" data-brand="sst" data-theme="light">
                      <div className="sxc-top">
                        <p className="sxc-kicker">{startup.kicker}</p>
                        <h3 className="sxc-title">
                          <a
                            className="sxc-link gtm-track-element"
                            href={startup.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-click-type="card_link"
                            data-click-text={startup.name}
                          >
                            {startup.name}
                            <Icon name="arrow-up-right-bold" />
                          </a>
                        </h3>
                        {startup.by && <p className="sxc-by">{startup.by}</p>}
                      </div>
                      <hr className="sxc-rule" />
                      <p className="sxc-text">{startup.text}</p>
                    </div>
                  </article>
                </li>
              ))}
            </Carousel>
            <h3
              data-slot="heading"
              data-size="2"
              className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink sx-sh sx-sh--2_medium"
            >
              Founders with an MVP get a fast track to ISB I-Venture. Demo days bring in Peak XV, Lightrock
              and Tiger Global.
            </h3>
            <div className="sxs-ctas">
              <Button
                variant="secondary"
                size="lg"
                href="https://www.scaler.com/school-of-technology/campus-life/"
                target="_blank"
                rel="noopener noreferrer"
                data-click-type="cta_click"
                data-click-text="Explore the Innovation Lab"
              >
                Explore the Innovation Lab
                <Icon name="arrow-up-right-bold" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
