// Blessing cards, each with a one-tap copy button. All client-side.
"use client";

import { useState, useRef } from "react";
import type { UiStrings } from "../../lib/ui-strings";
import { copyText } from "./copyText";
import { attemptId, reportToolJob, track } from "../../lib/events";

type Item = { title: string; body: string; /** optional one-line translation shown under the body, never copied */ note?: string };

export default function Blessings({
  items,
  strings: t,
  variant,
}: {
  items: Item[];
  strings: UiStrings;
  /** Layout variant: "2col" | "open" | "quote" | "chips" — undefined keeps the single-column card list. */
  variant?: string;
}) {
  const [copied, setCopied] = useState<number | null>(null);
  const attempt = useRef(attemptId());

  async function onCopy(index: number, text: string) {
    if (await copyText(text)) {
      setCopied(index);
      setTimeout(() => setCopied((cur) => (cur === index ? null : cur)), 800);
      reportToolJob({ outcome: "ok", ms: 0, lane: "browser", dur_s: 0, fmt: "text" }, attempt.current);
    } else {
      track("task_error", { reason: "clipboard_blocked" }, attempt.current);
    }
  }

  return (
    <div className={`bless${variant ? ` bless-${variant}` : ""}`}>
      {items.map((item, i) => (
        <div className="bless-card" key={item.title} data-blessing={item.title}>
          <div className="bless-text">
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            {item.note ? <p className="bless-note">{item.note}</p> : null}
          </div>
          <button
            type="button"
            className={`copy-btn${copied === i ? " ok" : ""}`}
            aria-label={`${t.copyAriaPrefix}${item.title}`}
            onClick={() => onCopy(i, item.body)}
          >
            {copied === i ? t.copiedButton : t.copyButton}
          </button>
        </div>
      ))}
    </div>
  );
}
