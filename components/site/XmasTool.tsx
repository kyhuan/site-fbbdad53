// The answer card + live countdown, the home page's tool.
// Everything is computed in the visitor's browser from their own clock —
// no input, no server, no wait: the answer is the first thing on screen.
"use client";

import { useEffect, useState } from "react";
import { xmasAnswer, countdownParts, type XmasAnswer } from "../../lib/xmas";
import type { UiStrings } from "../../lib/ui-strings";
import { copyText } from "./copyText";

export default function XmasTool({ strings: t }: { strings: UiStrings }) {
  const [ans, setAns] = useState<XmasAnswer>(() => xmasAnswer(new Date()));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const tick = () => setAns(xmasAnswer(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const cd = countdownParts(ans.ms);

  async function copyAnswer() {
    const text = `${ans.dateText} ${ans.weekday} ${ans.lunarText} ${t.daysPrefix}${ans.days}${t.daysSuffix}`;
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 800);
    }
  }

  return (
    <div className="tool-box" data-tool="xmas-date-answer" data-capability="xmas-date-answer" data-operation="text-transform" data-state="success">
      <div className="seal-card" aria-live="polite" data-tool-output data-days={ans.days} data-year={ans.year} data-weekday={ans.weekday} data-lunar={ans.lunarText}>
        <div className="stamp">
          <div className="coin" aria-hidden="true">
            {t.sealWord}
          </div>
          <div className="year" suppressHydrationWarning>
            {ans.year} · {t.sealYearSuffix}
          </div>
          <button
            type="button"
            className={`copy-answer${copied ? " ok" : ""}`}
            onClick={copyAnswer}
            aria-label={t.copyAnswerAria}
            data-copy-answer
          >
            {copied ? t.copiedButton : t.copyAnswerButton}
          </button>
        </div>
        <div className="date" suppressHydrationWarning>
          {ans.dateText}
        </div>
        <div className="lunar" suppressHydrationWarning>
          {ans.weekday} · {ans.lunarText}
        </div>
        <div className="days" suppressHydrationWarning>
          {t.daysPrefix} <span data-days>{ans.days}</span> {t.daysSuffix}
        </div>
      </div>
      <div
        className="cd"
        data-tool="xmas-countdown"
        data-capability="xmas-countdown"
        data-operation="text-transform"
        data-state="ticking"
        data-countdown
        role="timer"
        aria-label={t.countdownAria}
        suppressHydrationWarning
      >
        <span className="grp">
          <span className="num" data-cd data-cd-d suppressHydrationWarning>
            {cd.days}
          </span>
          <span className="unit">{t.unitDays}</span>
        </span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd data-cd-h suppressHydrationWarning>
            {cd.hours}
          </span>
          <span className="unit">{t.unitHours}</span>
        </span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd data-cd-m suppressHydrationWarning>
            {cd.minutes}
          </span>
          <span className="unit">{t.unitMinutes}</span>
        </span>
        <span className="sep" aria-hidden="true">
          ·
        </span>
        <span className="grp">
          <span className="num" data-cd data-cd-s suppressHydrationWarning>
            {cd.seconds}
          </span>
          <span className="unit">{t.unitSeconds}</span>
        </span>
      </div>
    </div>
  );
}
