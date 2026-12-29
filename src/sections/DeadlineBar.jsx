export default function DeadlineBar() {
  return (
    <div
      className="sxdl"
      data-sx-deadline=""
      data-brand="sst"
      data-theme="light"
      data-track-section="deadline_bar"
    >
      <div
        data-slot="banner"
        data-tone="brand"
        data-appearance="solid"
        data-shine=""
        role="status"
        className={
          "flex w-full items-start gap-3 rounded-none border-0 border-b py-2 pl-[max(var(--space-gutter),env(safe-area-inset-left,0px))] pr-[max(var(--space-gutter),env(safe-area-inset-right,0px))] font-sans type-body-sm [&>[data-slot=banner-icon]_svg:not([class*='size-'])]:size-icon-sm border-surface-brand-solid bg-surface-brand-solid text-content-on-brand-solid"
        }
      >
        <div data-slot="banner-content" className="flex min-w-0 flex-1 flex-wrap items-start gap-x-4 gap-y-1">
          <div
            data-slot="banner-message"
            className={
              "min-w-[min(100%,var(--size-measure-min))] flex-1 break-words [&_strong]:font-semibold py-[calc((var(--size-control-sm)-var(--type-body-sm-size)*var(--type-body-sm-lh))/2)]"
            }
          >
            <span className="sxdl-long">Applications for the 2027 intake close 9 January 2027</span>
            <span className="sxdl-short">Applications close 9 Jan</span>
            <time className="sxdl-count" dateTime="2027-01-09T18:29:00.000Z">
              <span className="sxdl-sr">9 Jan, 11:59 PM IST</span>
              <span className="sxdl-units" aria-hidden="true">
                <span className="sxdl-unit">
                  <span className="sxdl-n" data-sx-unit="0" data-digits="2">
                    --
                  </span>
                  <span className="sxdl-name" data-short="D">
                    <span className="sxdl-name-long">Day</span>
                  </span>
                </span>
                <span className="sxdl-unit">
                  <span className="sxdl-n" data-sx-unit="1" data-digits="2">
                    --
                  </span>
                  <span className="sxdl-name" data-short="H">
                    <span className="sxdl-name-long">Hrs</span>
                  </span>
                </span>
                <span className="sxdl-unit">
                  <span className="sxdl-n" data-sx-unit="2" data-digits="2">
                    --
                  </span>
                  <span className="sxdl-name" data-short="M">
                    <span className="sxdl-name-long">Mins</span>
                  </span>
                </span>
                <span className="sxdl-unit">
                  <span className="sxdl-n" data-sx-unit="3" data-digits="2">
                    --
                  </span>
                  <span className="sxdl-name" data-short="S">
                    <span className="sxdl-name-long">Sec</span>
                  </span>
                </span>
              </span>
            </time>
          </div>
        </div>
      </div>
    </div>
  );
}
