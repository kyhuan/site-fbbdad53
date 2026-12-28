// The 2027 detail page's live day count: computed in the visitor's browser
// from their own clock — a static-export page must never show a number that
// froze at `next build`, so the text node is painted straight to the DOM
// (same pattern as the countdown tool). Days only, never negative before
// the day: the approved copy promises 「还有N天」.
"use client";

import { useEffect, useRef } from "react";

const TARGET_MS = new Date(2027, 11, 25, 0, 0, 0, 0).getTime();

export default function DaysUntil2027(): React.ReactNode {
  const numRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const paint = () => {
      const days = Math.max(0, Math.ceil((TARGET_MS - Date.now()) / 86400000));
      if (numRef.current) numRef.current.textContent = String(days);
    };
    paint();
    const id = setInterval(paint, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <p
      className="cd"
      suppressHydrationWarning
    >
      <span className="unit">距2027年12月25日</span>
      <span className="sep" aria-hidden="true">
        ·
      </span>
      <span className="grp">
        <span
          className="num"
          data-days-until-2027
          suppressHydrationWarning
          ref={(el) => {
            numRef.current = el;
          }}
        >
          {Math.max(0, Math.ceil((TARGET_MS - Date.now()) / 86400000))}
        </span>
        <span className="unit">天</span>
      </span>
    </p>
  );
}
