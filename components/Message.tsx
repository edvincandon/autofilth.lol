"use client";

import { MouseEvent } from "react";

const MESSAGE = "Merry christmas ! 🎄";

/* tied to the text: a new message shows up again for everyone */
const STORAGE_KEY = `message:${MESSAGE}`;

/* runs before first paint, so a dismissed message never flashes in */
const HIDE_SCRIPT = `try{if(localStorage.getItem(${JSON.stringify(
  STORAGE_KEY
)})!==null)document.currentScript.parentElement.hidden=true}catch{}`;

/* inline scripts do not run when React renders on the client, refs do */
const hideDismissed = (section: HTMLElement | null) => {
  try {
    if (section && localStorage.getItem(STORAGE_KEY) !== null)
      section.hidden = true;
  } catch {}
};

const dismiss = ({ currentTarget }: MouseEvent) => {
  currentTarget.closest("section")!.hidden = true;
  try {
    localStorage.setItem(STORAGE_KEY, "1");
  } catch {}
};

export const Message = () => (
  <section
    ref={hideDismissed}
    aria-label="Message"
    suppressHydrationWarning
    className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-10 mx-auto w-fit rounded-2xl bg-[#23253f]/80 shadow-lg shadow-black/40 backdrop-blur-xl sm:left-auto sm:right-4 sm:mx-0"
  >
    <script dangerouslySetInnerHTML={{ __html: HIDE_SCRIPT }} />
    <div className="flex items-center gap-3 py-2 pl-3 pr-1">
      {/* zoomed in to crop the corners of the picture */}
      <span
        aria-hidden
        className="h-9 w-9 shrink-0 rounded-full bg-[url('/ed.jpg')] bg-[length:112%] bg-center"
      />
      <div className="text-sm leading-5">
        <p className="font-semibold">Ed</p>
        <p className="text-white/70">{MESSAGE}</p>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss message"
        className="flex h-11 w-11 items-center justify-center rounded-2xl text-white/50 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/60"
      >
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="m4 4 8 8M12 4l-8 8" />
        </svg>
      </button>
    </div>
  </section>
);
