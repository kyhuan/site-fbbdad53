// The countdown page's tool: the home's answer card + per-second countdown,
// plus the Christmas Eve cell the approved copy promises under it ("工具下方
// 另有平安夜一格"). Everything is computed in the visitor's browser from
// their own clock — no input, no server, no wait: the answer is on screen
// the moment the page opens.
"use client";

import { useEffect, useRef, useState } from "react";
import { xmasAnswer, xmasCardAnswer, xmasTarget, countdownParts, type XmasAnswer } from "../../lib/xmas";
import type { UiStrings } from "../../lib/ui-strings";
import { copyText } from "./copyText";
import { attemptId, reportToolJob, track } from "../../lib/events";

/** Christmas Eve points one day before this countdown's Christmas; once
 * that midnight has passed it rolls to next year's Dec 24, so the cell
 * keeps counting like the Christmas one does. */
function pinganyeTarget(now: Date): Date {
  const year = xmasTarget(now).getFullYear();
  const t = new Date(year, 11, 24, 0, 0, 0, 0);
  return t.getTime() <= now.getTime() ? new Date(year + 1, 11, 24, 0, 0, 0, 0) : t;
}

export default function CountdownTool({ strings: t }: { strings: UiStrings }) {
  // The answer card is pinned to this calendar year (tool spec
  // xmas-date-answer); the ticking rows roll to next Christmas from
  // 12月26日 (tool spec xmas-countdown, 天数始终为正数).
  const [ans, setAns] = useState<XmasAnswer>(() => xmasCardAnswer(new Date()));
  const [cdMs, setCdMs] = useState(() => xmasAnswer(new Date()).ms);
  const [copied, setCopied] = useState(false);
  // One anonymous attempt id for this page-load attempt's events.
  const attempt = useRef(attemptId());
  // Both countdown rows are painted straight to the DOM, so the visitor's
  // own clock always wins over the build-time server text — a static-export
  // page must never show the minutes that passed since `next build`.
  const cdRefs = useRef<{ d?: HTMLElement | null; h?: HTMLElement | null; m?: HTMLElement | null; s?: HTMLElement | null; days?: HTMLElement | null }>({});
  const pyRefs = useRef<{ d?: HTMLElement | null; h?: HTMLElement | null; m?: HTMLElement | null; s?: HTMLElement | null }>({});

  useEffect(() => {
    const paint = () => {
      const now = new Date();
      const a = xmasCardAnswer(now);
      setAns(a);
      const live = xmasAnswer(now);
      setCdMs(live.ms);
      const c = countdownParts(live.ms);
      const r = cdRefs.current;
      if (r.d) r.d.textContent = c.days;
      if (r.h) r.h.textContent = c.hours;
      if (r.m) r.m.textContent = c.minutes;
      if (r.s) r.s.textContent = c.seconds;
      if (r.days) r.days.textContent = String(a.days);
      const pc = countdownParts(Math.max(0, pinganyeTarget(now).getTime() - now.getTime()));
      const q = pyRefs.current;
      if (q.d) q.d.textContent = pc.days;
      if (q.h) q.h.textContent = pc.hours;
      if (q.m) q.m.textContent = pc.minutes;
      if (q.s) q.s.textContent = pc.seconds;
    };
    paint();
    const id = setInterval(paint, 1000);
    return () => clearInterval(id);
  }, []);

  const cd = countdownParts(cdMs);
  const py = countdownParts(Math.max(0, pinganyeTarget(new Date()).getTime() - Date.now()));

  async function copyAnswer() {
    const text = `${ans.dateText} ${ans.weekday} ${ans.lunarText} ${t.daysPrefix}${ans.days}${t.daysSuffix}`;
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 800);
      // First action after the result = the visitor saved it: one tool_job.
      reportToolJob({ outcome: "ok", ms: 0, lane: "browser", dur_s: 0, fmt: "text" }, attempt.current);
    } else {
      track("task_error", { reason: "clipboard_blocked" }, attempt.current);
    }
  }

  return (
    <div className="tool-box" data-tool="xmas-daojishi-countdown" data-capability="xmas-daojishi-countdown" data-operation="text-transform" data-state="success">
      <div className="seal-card" aria-live="polite" data-tool-output data-days={ans.days} data-year={ans.year} data-weekday={ans.weekday} data-lunar={ans.lunarText}>
        <div className="stamp">
          <div className="coin" aria-hidden="true">
            {t.sealWord}
          </div>
          <div className="year" suppressHydrationWarning>
            {ans.year} · {t.sealYearSuffix}
          </div>
        </div>
        <div className="date" suppressHydrationWarning>
          {ans.dateText}
        </div>
        <div className="lunar" suppressHydrationWarning>
          {ans.weekday} · {ans.lunarText}
        </div>
        <div className="days" suppressHydrationWarning>
          {t.daysPrefix} <span data-days ref={(el) => { cdRefs.current.days = el; }}>{ans.days}</span> {t.daysSuffix}
        </div>
      </div>
      {/* The tool's one primary action: copy the whole answer. Solid accent. */}
      <button
        type="button"
        className={`tool-cta${copied ? " ok" : ""}`}
        onClick={copyAnswer}
        aria-label={t.copyAnswerAria}
        data-copy-answer
      >
        {copied ? t.copiedButton : t.copyAnswerButton}
      </button>
      <div
        className="cd"
        data-tool="xmas-daojishi-countdown-timer"
        data-capability="xmas-countdown"
        data-operation="text-transform"
        data-state="ticking"
        data-countdown
        role="timer"
        aria-label={t.countdownAria}
        suppressHydrationWarning
      >
        <span className="grp">
          <span className="num" data-cd data-cd-d suppressHydrationWarning ref={(el) => { cdRefs.current.d = el; }}>
            {cd.days}
          </span>
          <span className="unit">{t.unitDays}</span>
        </span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd data-cd-h suppressHydrationWarning ref={(el) => { cdRefs.current.h = el; }}>
            {cd.hours}
          </span>
          <span className="unit">{t.unitHours}</span>
        </span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd data-cd-m suppressHydrationWarning ref={(el) => { cdRefs.current.m = el; }}>
            {cd.minutes}
          </span>
          <span className="unit">{t.unitMinutes}</span>
        </span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd data-cd-s suppressHydrationWarning ref={(el) => { cdRefs.current.s = el; }}>
            {cd.seconds}
          </span>
          <span className="unit">{t.unitSeconds}</span>
        </span>
      </div>
      {/* The Christmas Eve cell, below the Christmas countdown, as the
          approved copy promises: same algorithm, its own ticking row. */}
      <div
        className="cd"
        data-tool="xmas-pinganye-countdown"
        data-capability="xmas-countdown"
        data-operation="text-transform"
        data-state="ticking"
        data-countdown
        role="timer"
        aria-label="距平安夜（12月24日）还有多久，逐秒更新"
        suppressHydrationWarning
      >
        <span className="unit">平安夜 · 距12月24日</span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd-py data-cd-d suppressHydrationWarning ref={(el) => { pyRefs.current.d = el; }}>
            {py.days}
          </span>
          <span className="unit">{t.unitDays}</span>
        </span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd-py data-cd-h suppressHydrationWarning ref={(el) => { pyRefs.current.h = el; }}>
            {py.hours}
          </span>
          <span className="unit">{t.unitHours}</span>
        </span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd-py data-cd-m suppressHydrationWarning ref={(el) => { pyRefs.current.m = el; }}>
            {py.minutes}
          </span>
          <span className="unit">{t.unitMinutes}</span>
        </span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd-py data-cd-s suppressHydrationWarning ref={(el) => { pyRefs.current.s = el; }}>
            {py.seconds}
          </span>
          <span className="unit">{t.unitSeconds}</span>
        </span>
      </div>
    </div>
  );
}
