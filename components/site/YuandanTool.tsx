// The 元旦 tool: the site's existing countdown engine given this page's own
// input (1月1日) and result (the date answer card + per-second countdown).
// Same seal card, copy button and cd readout as CountdownTool — no new look,
// no new backend. 元旦 has no lunar side, so no 农历 cell.
"use client";

import { useEffect, useRef, useState } from "react";
import type { UiStrings } from "../../lib/ui-strings";
import { yuandanAnswer, type YuandanAnswer } from "../../lib/yuandan";
import { countdownParts } from "../../lib/xmas";
import { copyText } from "./copyText";
import { attemptId, reportToolJob, track } from "../../lib/events";

function paint(answer: YuandanAnswer) {
  const parts = countdownParts(answer.ms);
  return {
    days: answer.days,
    hours: parts.hours,
    minutes: parts.minutes,
    seconds: parts.seconds,
  };
}

export default function YuandanTool({ strings: t }: { strings: UiStrings }) {
  const [answer, setAnswer] = useState<YuandanAnswer | null>(null);
  const [copied, setCopied] = useState(false);
  const attempt = useRef(attemptId());

  useEffect(() => {
    let alive = true;
    const tick = () => {
      if (alive) setAnswer(yuandanAnswer(new Date()));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, []);

  async function onCopy() {
    if (!answer) return;
    const text = `${answer.dateText} ${answer.weekday} ${t.daysPrefix}${answer.days}${t.daysSuffix}`;
    if (await copyText(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
      reportToolJob({ outcome: "ok", ms: 0, lane: "browser", dur_s: 0, fmt: "text" }, attempt.current);
    } else {
      track("task_error", { reason: "clipboard_blocked" }, attempt.current);
    }
  }

  const cd = answer ? paint(answer) : { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return (
    <div className="tool-box" data-tool="yuandan-daojishi-countdown" data-capability="yuandan-countdown" data-operation="text-transform" data-state="success">
      <div className="seal-card" aria-live="polite" data-tool-output="yuandan-date" data-tool="yuandan-answer-card">
        <div className="coin" aria-hidden="true">
          元旦
        </div>
        <div className="seal-text">
          {answer ? (
            <>
              <div className="seal-year">
                {answer.year} · 新年
              </div>
              <div className="seal-date" data-tool-output="yuandan-date">
                {answer.dateText}
              </div>
              <div className="seal-meta">
                {answer.weekday} · {t.daysPrefix}
                {answer.days}
                {t.daysSuffix}
              </div>
            </>
          ) : (
            <div className="seal-year">元旦 · 1月1日</div>
          )}
        </div>
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className={`btn-primary copy-answer${copied ? " ok" : ""}`}
          onClick={onCopy}
          aria-label="复制元旦日期答案"
        >
          {copied ? t.copiedButton : t.copyAnswerButton}
        </button>
      </div>

      {answer ? (
        <div
          className="cd"
          data-tool="yuandan-daojishi-countdown-timer"
          data-capability="yuandan-countdown"
          data-operation="text-transform"
          data-state="success"
          data-countdown="live"
          aria-label="距离元旦（1月1日）倒计时，逐秒更新"
          role="timer"
        >
          <span className="cd-part">
            {cd.days}
            <span className="cd-unit">{t.unitDays}</span>
          </span>
          ·
          <span className="cd-part">
            {cd.hours}
            <span className="cd-unit">{t.unitHours}</span>
          </span>
          ·
          <span className="cd-part">
            {cd.minutes}
            <span className="cd-unit">{t.unitMinutes}</span>
          </span>
          ·
          <span className="cd-part">
            {cd.seconds}
            <span className="cd-unit">{t.unitSeconds}</span>
          </span>
        </div>
      ) : null}
    </div>
  );
}
