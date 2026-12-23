/* Plain utilities only: these also have to apply inside shadow roots */

/** 16px text: iOS zooms in on smaller fields */
export const FIELD_CLASS =
  "w-full rounded-xl border border-transparent bg-white/[0.08] px-4 py-3 text-base text-white transition-colors placeholder:text-white/40 hover:bg-white/[0.12] focus:border-white/50 focus:outline-none disabled:opacity-50";

export const BUTTON_CLASS =
  "w-full rounded-xl bg-white px-4 py-3 text-base font-semibold text-[#0b0d1a] transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40";

/** Frosted glass. The blur is on a pseudo-element: on the card itself it would
 * create a stacking context and a containing block around the fields, which
 * changes how password managers position their UI. */
export const CARD_CLASS =
  "relative before:absolute before:inset-0 before:-z-10 before:rounded-3xl before:bg-white/[0.07] before:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] before:backdrop-blur-xl before:backdrop-saturate-150 before:content-['']";

/** Secondary actions */
export const LINK_CLASS =
  "min-h-[44px] text-xs text-white/60 transition-colors hover:text-white";
