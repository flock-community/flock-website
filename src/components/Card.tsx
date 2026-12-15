/** The bordered card with the pattern background (events, cases, posts…). Add padding and
    width where it's used. */
export const CARD = 'flex flex-col items-start border border-line bg-surface bg-pattern bg-cover bg-top-left';

/** Photo at the top of a card */
export const CARD_IMAGE = 'mt-5 mb-7.5 w-full object-cover';

/** Host logo next to "Hosted by" */
export const EVENT_LOGO = 'mb-2.5 ml-2.5 h-[37px] w-auto max-w-25';

/** The line pattern as a layer behind a section's or box's content (give that a z-index) */
export const PATTERN_LINES = (
  <img
    src="/assets/images/60e2dca9460a6273046e82d4_Pattern2.svg"
    loading="lazy"
    alt=""
    className="pointer-events-none absolute inset-0 z-0 size-full object-cover"
  />
);
