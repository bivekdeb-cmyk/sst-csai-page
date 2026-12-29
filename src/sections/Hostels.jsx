export default function Hostels() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="hostels"
        aria-labelledby="hostels-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="hostels"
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
                {"Hostels & safety"}
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="hostels-title"
              >
                {"Live on campus, "}
                <span className="h-tail">safely.</span>
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                A fully residential campus, with support and food close to class.
              </p>
            </div>
          </div>
          <div className="sxs-body">
            <div className="sxcr" data-layout="grid" data-columns="3" data-phone="row" data-sx-bleed="">
              <ul className="sxcr-track">
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/residence-courtyard-960.webp"
                        alt=""
                        width={1600}
                        height={1067}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Wardens and controlled access</h3>
                      <p className="sxc-text">
                        On-campus living designed for focused building and strong peer community.
                      </p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-campus-courtyard-960.webp"
                        alt=""
                        width={1920}
                        height={1280}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">In-house counsellors</h3>
                      <p className="sxc-text">
                        Professional counselling on campus, whenever students need it.
                      </p>
                    </div>
                  </article>
                </li>
                <li>
                  <article className="sxc" data-style="inset_top" data-look="photo" data-sx-enter="card">
                    <div className="sxc-inset">
                      <img
                        className="sxc-pic"
                        src="/images/sst-campus-cafeteria-960.webp"
                        alt=""
                        width={1920}
                        height={1280}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sxc-body">
                      <h3 className="sxc-title">Cafeteria</h3>
                      <p className="sxc-text">Healthy food options, a short walk from class.</p>
                    </div>
                  </article>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
