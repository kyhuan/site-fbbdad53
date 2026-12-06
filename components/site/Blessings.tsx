// Blessing cards, each with a one-tap copy button. All client-side.
"use client";

import { useState } from "react";
import type { UiStrings } from "../../lib/ui-strings";
import { copyText } from "./copyText";

type Item = { title: string; body: string };

export default function Blessings({ items, strings: t }: { items: Item[]; strings: UiStrings }) {
  const [copied, setCopied] = useState<number | null>(null);

  async function onCopy(index: number, text: string) {
    const ok = await copyText(text);
    if (!ok) return;
    setCopied(index);
    setTimeout(() => setCopied((cur) => (cur === index ? null : cur)), 800);
  }

  return (
    <div className="bless">
      {items.map((item, i) => (
        <div className="bless-card" key={item.title} data-blessing={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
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
