import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

export default function Faq() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="faq"
        aria-labelledby="faq-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="faq"
      >
        <div
          data-slot="container"
          data-width="default"
          className="mx-auto w-full min-w-0 px-gutter max-w-(--size-container-max)"
        >
          <div className="sxs-split" data-sticky="">
            <div className="sxs-aside">
              <p
                data-slot="heading"
                data-size="eyebrow"
                className="m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow in-data-[surface-ink=on-image]:text-on-image-ink-secondary text-content-brand sxs-eyebrow"
              >
                FAQs
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="faq-title"
              >
                {"Questions, answered. "}
                <span className="h-tail">For students and parents.</span>
              </h2>
              <span className="sxs-aside-mark" hidden />
              <Button
                variant="primary"
                size="lg"
                href="#callback"
                data-click-type="cta_click"
                data-click-text="Talk to a counsellor"
                data-sx-ctl="form"
                data-form-modal="callback"
                aria-haspopup="dialog"
              >
                Talk to a counsellor
                <Icon name="arrow-right-bold" />
              </Button>
            </div>
            <div className="sxs-body">
              <details name="sx-faq-faq" className="sxfq" open>
                <summary
                  className="sxfq-q gtm-track-element"
                  data-click-type="faq_toggle"
                  data-click-text="Does SST offer a BTech? What degree will I get?"
                >
                  <span className="sxfq-q-text">Does SST offer a BTech? What degree will I get?</span>
                  <span className="sxfq-icon" aria-hidden="true" />
                </summary>
                <div className="sxfq-a">
                  <p>
                    No. You earn a UGC-recognised BS from IIT Madras or BSc (Hons) from BITS Pilani, in
                    parallel.
                  </p>
                </div>
              </details>
              <details name="sx-faq-faq" className="sxfq">
                <summary
                  className="sxfq-q gtm-track-element"
                  data-click-type="faq_toggle"
                  data-click-text="Will I get placed?"
                >
                  <span className="sxfq-q-text">Will I get placed?</span>
                  <span className="sxfq-icon" aria-hidden="true" />
                </summary>
                <div className="sxfq-a">
                  <p>
                    Offers for our first batch came in before the placement season started, at a ₹20.4 LPA average
                    CTC. We share results, not promises.
                  </p>
                </div>
              </details>
              <details name="sx-faq-faq" className="sxfq">
                <summary
                  className="sxfq-q gtm-track-element"
                  data-click-type="faq_toggle"
                  data-click-text="Is the campus residential and safe?"
                >
                  <span className="sxfq-q-text">Is the campus residential and safe?</span>
                  <span className="sxfq-icon" aria-hidden="true" />
                </summary>
                <div className="sxfq-a">
                  <p>
                    Yes. Students live on our 20-acre campus in Electronic City, with wardens, controlled
                    access and in-house counsellors.
                  </p>
                </div>
              </details>
              <details name="sx-faq-faq" className="sxfq">
                <summary
                  className="sxfq-q gtm-track-element"
                  data-click-type="faq_toggle"
                  data-click-text="What does it cost?"
                >
                  <span className="sxfq-q-text">What does it cost?</span>
                  <span className="sxfq-icon" aria-hidden="true" />
                </summary>
                <div className="sxfq-a">
                  <p>
                    {"See "}
                    <a
                      href="#fees"
                      className="gtm-track-element"
                      data-click-type="faq_link"
                      data-click-text="Fees and scholarships"
                    >
                      Fees and scholarships
                    </a>
                    {" for the full cost. Scholarships and education loans are available."}
                  </p>
                </div>
              </details>
              <details name="sx-faq-faq" className="sxfq">
                <summary
                  className="sxfq-q gtm-track-element"
                  data-click-type="faq_toggle"
                  data-click-text="How does NSET work?"
                >
                  <span className="sxfq-q-text">How does NSET work?</span>
                  <span className="sxfq-icon" aria-hidden="true" />
                </summary>
                <div className="sxfq-a">
                  <p>It is a ₹1,000 online test of maths and problem-solving, with one free retake.</p>
                </div>
              </details>
              <details name="sx-faq-faq" className="sxfq">
                <summary
                  className="sxfq-q gtm-track-element"
                  data-click-type="faq_toggle"
                  data-click-text="Can commerce or arts students apply?"
                >
                  <span className="sxfq-q-text">Can commerce or arts students apply?</span>
                  <span className="sxfq-icon" aria-hidden="true" />
                </summary>
                <div className="sxfq-a">
                  <p>Yes, if you scored 60%+ in Class 12 Maths and meet the age limit.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
