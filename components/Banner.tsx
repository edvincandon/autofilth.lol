"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "banner-dismissed";

export default function Banner() {
  // Hidden until storage is read, so a dismissed banner never flashes in.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(localStorage.getItem(STORAGE_KEY) !== "1");
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-center border-t border-pink-400/20 bg-pink-400/10 py-1.5 text-xs font-medium text-pink-200/80 backdrop-blur-sm">
      Hi from Ed 💖
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss banner"
        className="absolute right-3 px-1 text-base leading-none text-pink-200/60 hover:text-pink-100"
      >
        ×
      </button>
    </div>
  );
}
