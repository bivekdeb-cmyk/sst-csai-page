// SSX design-system classes for dialogs, the side drawer (desktop) and the bottom sheet (phones).
export const DIALOG = {
  overlay: {
    className:
      "fixed inset-0 z-overlay bg-surface-overlay-scrim data-[state=open]:animate-ssx-overlay-in data-[state=closed]:animate-ssx-overlay-out motion-reduce:animate-none",
    "data-slot": "dialog-overlay",
  },
  content: {
    className:
      "fixed top-1/2 left-1/2 z-dialog -translate-x-1/2 -translate-y-1/2 w-[min(var(--size-panel-lg),calc(100vw-var(--space-8)))] max-sm:w-[calc(100vw-var(--space-6))] flex max-h-[calc(100dvh-var(--space-8))] flex-col overflow-hidden short-sm:max-h-[calc(100dvh-var(--space-4))] rounded-xl border border-border-raised bg-surface-raised text-content shadow-overlay font-sans outline-none data-[state=open]:animate-ssx-dialog-in data-[state=closed]:animate-ssx-dialog-out motion-reduce:animate-none [&>[data-slot=dialog-header]]:pe-16",
    "data-slot": "dialog-content",
    "data-variant": "default",
    "data-layout": "default",
    "data-elevation": "raised",
  },
  header: {
    className: "flex shrink-0 items-start gap-4 border-b border-border-decorative p-5 short-sm:py-3",
    "data-slot": "dialog-header",
  },
  headerText: { className: "grid min-w-0 flex-1 gap-1", "data-slot": "dialog-header-text" },
  title: {
    className:
      "m-0 font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink text-content",
    "data-slot": "dialog-title",
  },
  description: {
    className:
      "font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-sm m-0",
    "data-slot": "dialog-description",
  },
  body: {
    className:
      "min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 short-sm:py-3 [--scroll-pad-x:var(--space-5)] [--scroll-pad-bottom:var(--space-5)] short-sm:[--scroll-pad-bottom:var(--space-3)]",
    "data-slot": "dialog-body",
  },
  closeX: {
    className:
      "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent max-w-full font-sans font-semibold text-center text-balance break-words touch-target pointer-coarse:[[data-slot=button-group]>&]:before:w-full pointer-coarse:[[data-slot=toggle-button-group]>&]:before:w-full cursor-pointer outline-none transition-all duration-[var(--motion-duration-normal)] ease-[var(--motion-easing-productive-in-out)] focus-visible:border-border-focus focus-visible:ring-focus-halo focus-visible:ring-halo disabled:pointer-events-none disabled:border-action-disabled-border disabled:bg-action-disabled disabled:text-action-disabled-fg disabled:[--button-well:var(--action-disabled-fg)] disabled:[--button-well-ink:var(--action-disabled-bg)] aria-disabled:not-data-loading:pointer-events-none data-loading:cursor-progress aria-invalid:border-danger-border aria-invalid:ring-danger-halo idle:hover:-translate-y-(--motion-offset-lift) idle:active:translate-y-0 idle:active:scale-(--motion-scale-press) idle:active:duration-(--motion-duration-instant) motion-reduce:transition-none motion-reduce:idle:hover:translate-y-0 motion-reduce:idle:active:scale-100 [[data-slot=button-group]_&]:idle:hover:translate-y-0 [[data-slot=button-group]_&]:idle:active:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 in-data-[surface-ink=on-image]:[--button-ink:var(--on-image-ink)] in-data-[surface-ink=on-image]:[--button-ink-fg:var(--on-image-action-fg)] in-data-[surface-ink=on-image]:[--button-ink-fg-hover:var(--on-image-action-fg-hover)] in-data-[surface-ink=on-image]:[--button-ink-hover:var(--on-image-action-bg-hover)] in-data-[surface-ink=on-image]:[--button-ink-active:var(--on-image-action-bg-active)] in-data-[surface-ink=on-image]:[--button-wash-hover:var(--on-image-wash-bg-hover)] in-data-[surface-ink=on-image]:[--button-wash-active:var(--on-image-wash-bg-active)] in-data-[surface-ink]:focus-visible:border-(--button-ink) in-data-[surface-ink]:focus-visible:ring-(--button-ink)/50 group/button has-[>[data-slot=button-icon]]:ease-[var(--motion-easing-productive-entrance)] has-[>[data-slot=button-icon]]:isolate has-[>[data-slot=button-icon]]:data-loading:transition-none has-[>[data-slot=button-icon]]:[&>[data-slot=spinner]]:hidden text-content-secondary idle:hover:bg-action-neutral-hover idle:hover:border-action-neutral-border-hover idle:hover:text-content idle:active:bg-action-neutral-active idle:active:text-content [[data-elevation=raised]_&]:idle:hover:bg-surface-raised-hover [[data-elevation=raised]_&]:idle:active:bg-surface-raised-active in-data-[surface-ink]:text-(--button-ink) in-data-[surface-ink]:idle:hover:bg-(--button-wash-hover) in-data-[surface-ink]:idle:hover:border-transparent in-data-[surface-ink]:idle:hover:text-(--button-ink) in-data-[surface-ink]:idle:active:bg-(--button-wash-active) in-data-[surface-ink]:idle:active:text-(--button-ink) size-control-sm p-0 [&_svg:not([class*='size-'])]:size-icon-sm absolute top-4 right-4 z-raised short-sm:top-2",
    "data-slot": "button",
    "data-variant": "neutral",
    "data-size": "icon-sm",
    "data-dialog-close-x": "",
  },
};
export const DRAWER = {
  content: {
    className:
      "fixed inset-y-0 z-dialog grid h-screen supports-[height:100dvh]:h-dvh grid-rows-[auto_minmax(0,1fr)_auto] pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] border-border-raised bg-surface-raised text-content shadow-overlay font-sans outline-none motion-reduce:animate-none right-0 border-l pr-[env(safe-area-inset-right,0px)] data-[state=open]:animate-ssx-drawer-in-right data-[state=closed]:animate-ssx-drawer-out-right w-[min(var(--size-panel-2xl),var(--size-panel-viewport-max))]",
    "data-slot": "side-drawer-content",
    "data-size": "wide",
    "data-side": "right",
    "data-elevation": "raised",
  },
  overlay: {
    className:
      "fixed inset-0 z-overlay bg-surface-overlay-scrim data-[state=open]:animate-ssx-overlay-in data-[state=closed]:animate-ssx-overlay-out motion-reduce:animate-none",
    "data-slot": "side-drawer-overlay",
    "aria-hidden": "true",
  },
  header: {
    className: "flex items-start gap-4 border-b border-border-decorative p-5",
    "data-slot": "side-drawer-header",
  },
  headerText: { className: "grid min-w-0 flex-1 gap-1", "data-slot": "side-drawer-header-text" },
  eyebrow: {
    className:
      "font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary m-0",
    "data-slot": "side-drawer-eyebrow",
    "data-size": "eyebrow",
  },
  title: {
    className:
      "font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink m-0 text-content",
    "data-slot": "side-drawer-title",
  },
  description: {
    className:
      "font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-sm m-0",
    "data-slot": "side-drawer-description",
  },
  body: {
    className:
      "min-h-0 overflow-y-auto p-5 [--scroll-pad-x:var(--space-5)] [--scroll-pad-bottom:var(--space-5)]",
    "data-slot": "side-drawer-body",
  },
};
export const SHEET = {
  content: {
    className:
      "fixed inset-x-0 bottom-0 z-dialog flex flex-col border-border-raised bg-surface-raised text-content shadow-overlay pb-[env(safe-area-inset-bottom)] font-sans outline-none data-[state=open]:animate-ssx-sheet-in data-[state=closed]:animate-ssx-sheet-out motion-reduce:animate-none max-h-(--bottom-sheet-max-height) rounded-t-xl border-t sm:mx-auto sm:w-full sm:max-w-panel-xl sm:border-x has-[>[data-slot=bottom-sheet-media]]:overflow-hidden has-[>[data-slot=bottom-sheet-media]]:[&>[data-slot=bottom-sheet-header]]:pt-5 has-[>[data-slot=bottom-sheet-media]]:[&>[data-slot=bottom-sheet-grabber]]:absolute max-sm:has-[>[data-slot=bottom-sheet-split][data-media-on-mobile=banner]]:[&>[data-slot=bottom-sheet-grabber]]:absolute has-[[data-slot=bottom-sheet-media]]:border-0 has-[>[data-slot=bottom-sheet-media]]:[&_[data-bottom-sheet-close-x]]:absolute has-[>[data-slot=bottom-sheet-media]]:[&_[data-bottom-sheet-close-x]]:end-3 has-[>[data-slot=bottom-sheet-media]]:[&_[data-bottom-sheet-close-x]]:top-[calc(env(safe-area-inset-top,0px)+var(--space-3))] has-[>[data-slot=bottom-sheet-media]]:[&_[data-bottom-sheet-close-x]]:z-raised has-[>[data-slot=bottom-sheet-media]]:[&_[data-bottom-sheet-close-x]]:bg-surface-raised has-[>[data-slot=bottom-sheet-media]]:[&_[data-bottom-sheet-close-x]]:shadow-raised has-[>[data-slot=bottom-sheet-media]]:[&_[data-bottom-sheet-close-x]:hover]:bg-surface-raised-hover max-sm:has-[>[data-slot=bottom-sheet-split][data-media-on-mobile=banner]]:[&_[data-bottom-sheet-close-x]]:absolute max-sm:has-[>[data-slot=bottom-sheet-split][data-media-on-mobile=banner]]:[&_[data-bottom-sheet-close-x]]:end-3 max-sm:has-[>[data-slot=bottom-sheet-split][data-media-on-mobile=banner]]:[&_[data-bottom-sheet-close-x]]:top-[calc(env(safe-area-inset-top,0px)+var(--space-3))] max-sm:has-[>[data-slot=bottom-sheet-split][data-media-on-mobile=banner]]:[&_[data-bottom-sheet-close-x]]:z-raised max-sm:has-[>[data-slot=bottom-sheet-split][data-media-on-mobile=banner]]:[&_[data-bottom-sheet-close-x]]:bg-surface-raised max-sm:has-[>[data-slot=bottom-sheet-split][data-media-on-mobile=banner]]:[&_[data-bottom-sheet-close-x]]:shadow-raised max-sm:has-[>[data-slot=bottom-sheet-split][data-media-on-mobile=banner]]:[&_[data-bottom-sheet-close-x]:hover]:bg-surface-raised-hover",
    "data-slot": "bottom-sheet-content",
    "data-size": "default",
    "data-elevation": "raised",
  },
  overlay: {
    className:
      "fixed inset-0 z-overlay bg-surface-overlay-scrim data-[state=open]:animate-ssx-overlay-in data-[state=closed]:animate-ssx-overlay-out motion-reduce:animate-none",
    "data-slot": "bottom-sheet-overlay",
    "aria-hidden": "true",
  },
  header: {
    className: "flex shrink-0 items-center justify-between gap-4 px-5 pb-4",
    "data-slot": "bottom-sheet-header",
  },
  headerText: { className: "grid min-w-0 flex-1 gap-1", "data-slot": "bottom-sheet-header-text" },
  eyebrow: {
    className:
      "font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-eyebrow text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary m-0",
    "data-slot": "bottom-sheet-eyebrow",
    "data-size": "eyebrow",
  },
  title: {
    className:
      "font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled type-h2 in-data-[surface-ink=on-image]:text-on-image-ink m-0 text-content",
    "data-slot": "bottom-sheet-title",
  },
  description: {
    className:
      "font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-body-sm m-0",
    "data-slot": "bottom-sheet-description",
  },
  body: {
    className:
      "flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pb-6 [--scroll-pad-x:var(--space-5)] [--scroll-pad-bottom:var(--space-6)]",
    "data-slot": "bottom-sheet-body",
  },
  grabber: {
    className:
      "flex shrink-0 justify-center py-3 inset-x-0 top-[env(safe-area-inset-top)] z-raised [[data-slot=bottom-sheet-content]:has(>[data-slot=bottom-sheet-media])>&>span]:bg-content-on-image max-sm:[[data-slot=bottom-sheet-content]:has(>[data-slot=bottom-sheet-split][data-media-on-mobile=banner])>&>span]:bg-content-on-image cursor-grab touch-none select-none active:cursor-grabbing",
    "data-slot": "bottom-sheet-grabber",
    "data-draggable": "",
    "aria-hidden": "true",
  },
  handle: {
    className: "block h-1 w-(--bottom-sheet-handle-width) rounded-full bg-border-strong shadow-raised",
  },
};
export const PANEL_CLOSE = {
  className:
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent max-w-full font-sans font-semibold text-center text-balance break-words touch-target pointer-coarse:[[data-slot=button-group]>&]:before:w-full pointer-coarse:[[data-slot=toggle-button-group]>&]:before:w-full cursor-pointer outline-none transition-all duration-[var(--motion-duration-normal)] ease-[var(--motion-easing-productive-in-out)] focus-visible:border-border-focus focus-visible:ring-focus-halo focus-visible:ring-halo disabled:pointer-events-none disabled:border-action-disabled-border disabled:bg-action-disabled disabled:text-action-disabled-fg disabled:[--button-well:var(--action-disabled-fg)] disabled:[--button-well-ink:var(--action-disabled-bg)] aria-disabled:not-data-loading:pointer-events-none data-loading:cursor-progress aria-invalid:border-danger-border aria-invalid:ring-danger-halo idle:active:translate-y-0 idle:active:scale-(--motion-scale-press) idle:active:duration-(--motion-duration-instant) motion-reduce:transition-none motion-reduce:idle:hover:translate-y-0 motion-reduce:idle:active:scale-100 [[data-slot=button-group]_&]:idle:hover:translate-y-0 [[data-slot=button-group]_&]:idle:active:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 in-data-[surface-ink=on-image]:[--button-ink:var(--on-image-ink)] in-data-[surface-ink=on-image]:[--button-ink-fg:var(--on-image-action-fg)] in-data-[surface-ink=on-image]:[--button-ink-fg-hover:var(--on-image-action-fg-hover)] in-data-[surface-ink=on-image]:[--button-ink-hover:var(--on-image-action-bg-hover)] in-data-[surface-ink=on-image]:[--button-ink-active:var(--on-image-action-bg-active)] in-data-[surface-ink=on-image]:[--button-wash-hover:var(--on-image-wash-bg-hover)] in-data-[surface-ink=on-image]:[--button-wash-active:var(--on-image-wash-bg-active)] in-data-[surface-ink]:focus-visible:border-(--button-ink) in-data-[surface-ink]:focus-visible:ring-(--button-ink)/50 group/button has-[>[data-slot=button-icon]]:ease-[var(--motion-easing-productive-entrance)] has-[>[data-slot=button-icon]]:isolate has-[>[data-slot=button-icon]]:data-loading:transition-none has-[>[data-slot=button-icon]]:[&>[data-slot=spinner]]:hidden text-action-tertiary-fg decoration-thick underline-offset-link in-data-[surface-ink]:text-(--button-ink) size-control-md p-0 [&_svg:not([class*='size-'])]:size-icon-md idle:hover:no-underline idle:hover:-translate-y-0.5 idle:hover:bg-action-tertiary-hover idle:hover:border-action-tertiary-border-hover idle:active:bg-action-tertiary-active in-data-[surface-ink]:idle:hover:bg-(--button-wash-hover) in-data-[surface-ink]:idle:hover:border-transparent in-data-[surface-ink]:idle:active:bg-(--button-wash-active)",
  "data-slot": "button",
  "data-variant": "tertiary",
  "data-size": "icon-md",
};
