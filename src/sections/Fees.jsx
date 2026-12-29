import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";

export default function Fees() {
  return (
    <div className="tn" data-section-tone="light">
      <section
        data-slot="section"
        data-density="roomy"
        className="min-w-0 py-12 sm:py-24"
        id="fees"
        aria-labelledby="fees-title"
        data-sx-section=""
        data-sx-ctl="entrance"
        data-track-section="fees"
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
                Fees and scholarships
              </p>
              <h2
                data-slot="heading"
                data-size="display"
                className="m-0 [overflow-wrap:anywhere] in-disabled:text-content-disabled type-display in-data-[surface-ink=on-image]:text-on-image-ink font-title [font-weight:var(--type-title-weight,var(--type-display-weight))] [letter-spacing:var(--type-title-tracking,var(--type-display-tracking))] sxs-title"
                id="fees-title"
              >
                {"Fees, scholarships "}
                <span className="h-tail">and loans.</span>
              </h2>
              <p
                data-slot="text"
                data-tone="secondary"
                data-size="lg"
                className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-lg"
              >
                See the full cost breakdown here.
              </p>
            </div>
          </div>
          <div className="sxs-body" data-rhythm="">
            <div className="sxad" data-show="fees">
              <div className="sxad-card sxad-fees sxad-structure" data-sx-enter="card">
                <div className="sxad-card-h">
                  <h3 id="_S_1_">{"Tuition, Hostel & Mess Fees"}</h3>
                </div>
                <div className="sxad-table" role="table" aria-labelledby="_S_1_" data-cols="2">
                  <div className="sxad-tr sxad-th" role="row">
                    <span role="columnheader">Fee</span>
                    <span role="columnheader">Amount</span>
                  </div>
                  <div className="sxad-tr" role="row">
                    <span role="cell">Admission Fee (Year 1)</span>
                    <span role="cell">₹50,000</span>
                  </div>
                  <div className="sxad-tr" role="row">
                    <span role="cell">SST Tuition Fee: Year 1</span>
                    <span role="cell">₹4.5 lakh</span>
                  </div>
                  <div className="sxad-tr" role="row">
                    <span role="cell">SST Tuition Fee: Year 2</span>
                    <span role="cell">₹5.25 lakh</span>
                  </div>
                  <div className="sxad-tr" role="row">
                    <span role="cell">SST Tuition Fee: Year 3</span>
                    <span role="cell">₹5.25 lakh</span>
                  </div>
                  <div className="sxad-tr" role="row">
                    <span role="cell">SST Tuition Fee: Year 4</span>
                    <span role="cell">₹2.5 lakh</span>
                  </div>
                  <div className="sxad-tr" role="row">
                    <span role="cell">SST Tuition Fee: Total</span>
                    <span role="cell">₹17.5 lakh</span>
                  </div>
                  <div className="sxad-tr" role="row">
                    <span role="cell">{"Hostel & Mess Fees, Years 1–3 (₹1.36 lakh + ₹60,000 a year)"}</span>
                    <span role="cell">₹5.88 lakh</span>
                  </div>
                  <div className="sxad-tr" role="row" data-total="">
                    <span role="cell">Total Amount</span>
                    <span role="cell">₹23.88 lakh</span>
                  </div>
                </div>
                <div className="sxad-notes">
                  <span className="sxad-live" data-on="">
                    Good to know
                  </span>
                  <ul>
                    <li className="sxad-fine">
                      Scholarships: awarded by the Scaler Impact Foundation, on merit and need. Need-based
                      support is for families earning under ₹5 LPA.
                    </li>
                    <li className="sxad-fine">
                      Terms: given for Year 1 and renewed on performance. Scholarships cover tuition only.
                    </li>
                    <li className="sxad-fine">
                      Loans: education loans are available with our partner banks.
                    </li>
                    <li className="sxad-fine">
                      The hostel fee is indicative. The exact fee is shared in your offer letter.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="sxs-ctas">
              <Button
                variant="primary"
                size="lg"
                href="https://www.scaler.com/school-of-technology/admission/"
                target="_blank"
                rel="noopener noreferrer"
                data-click-type="cta_click"
                data-click-text="View fees and scholarships"
              >
                View fees and scholarships
                <Icon name="arrow-up-right-bold" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
