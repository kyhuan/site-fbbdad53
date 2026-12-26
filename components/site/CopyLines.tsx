// Blessing lines the copy writes as "· " prefixed items inside one group:
// rendered as one copyable row per line, the site's existing one-tap copy
// (same classes and event reporting as Blessings). The bullet is the
// list marker; the words themselves render and copy unchanged.
"use client";

import { useState, useRef } from "react";
import type { PageSection } from "../../lib/content";
import type { UiStrings } from "../../lib/ui-strings";
import { copyText } from "./copyText";
import { attemptId, reportToolJob, track } from "../../lib/events";

export default function CopyLines({ section, strings: t }: { section: PageSection; strings: UiStrings }) {
  const [copied, setCopied] = useState<string | null>(null);
  const attempt = useRef(attemptId());

  const groups = (section.items ?? []).map((item) => ({
    title: item.title,
    lines: item.body
      .split(/\n+/)
      .map((raw) => raw.replace(/^\s*·\s*/, "").trim())
      .filter(Boolean),
  }));

  async function onCopy(key: string, text: string, label: string) {
    if (await copyText(text)) {
      setCopied(key);
      setTimeout(() => setCopied((cur) => (cur === key ? null : cur)), 800);
      reportToolJob({ outcome: "ok", ms: 0, lane: "browser", dur_s: 0, fmt: "text" }, attempt.current);
    } else {
      track("task_error", { reason: "clipboard_blocked" }, attempt.current);
    }
  }

  return (
    <div className="bless bless-open">
      {groups.map((group, gi) => (
        <div className="copy-group" key={group.title}>
          <h3>{group.title}</h3>
          {group.lines.map((line, li) => {
            const key = `${gi}-${li}`;
            return (
              <div className="bless-card" key={key}>
                <p className="bless-text">{line}</p>
                <button
                  type="button"
                  className={`copy-btn${copied === key ? " ok" : ""}`}
                  aria-label={`${t.copyAriaPrefix}${line.slice(0, 12)}`}
                  onClick={() => onCopy(key, line, group.title)}
                >
                  {copied === key ? t.copiedButton : t.copyButton}
                </button>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
