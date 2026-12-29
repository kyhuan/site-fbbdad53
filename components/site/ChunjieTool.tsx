// The 春节 tool: the site's existing countdown engine given this page's own
// input (下一个农历正月初一 00:00, from the verified 2027–2030 year table)
// and result (the date answer card + per-second countdown). Same seal card,
// copy button and cd readout as YuandanTool — no new look, no new backend.
// The readout renders only once the visitor's clock has computed a value.
"use client";

import { useEffect, useRef, useState } from "react";
import type { UiStrings } from "../../lib/ui-strings";
import { chunjieAnswer, type ChunjieAnswer } from "../../lib/chunjie";
import { countdownParts } from "../../lib/xmas";
import { copyText } from "./copyText";
import { attemptId, reportToolJob, track } from "../../lib/events";

function paint(answer: ChunjieAnswer) {
  const parts = countdownParts(answer.ms);
  return {
    days: answer.days,
    hours: parts.hours,
    minutes: parts.minutes,
    seconds: parts.seconds,
  };
}

export default function ChunjieTool({ strings: t }: { strings: UiStrings }) {
  const [answer, setAnswer] = useState<ChunjieAnswer | null>(null);
  const [copied, setCopied] = useState(false);
  const attempt = useRef(attemptId());

  useEffect(() => {
    let alive = true;
    const tick = () => {
      if (alive) setAnswer(chunjieAnswer(new Date()));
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
    const text = `${answer.dateText}（${answer.zodiac}年）${answer.weekday} ${t.daysPrefix}${answer.days}${t.daysSuffix}`;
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
    <div className="tool-box" data-tool="chunjie-daojishi-countdown" data-capability="chunjie-countdown" data-operation="text-transform" data-state="success">
      <div className="seal-card" aria-live="polite" data-tool-output="chunjie-date" data-tool="chunjie-answer-card">
        <div className="coin" aria-hidden="true">
          春节
        </div>
        <div className="seal-text">
          {answer ? (
            <>
              <div className="seal-year">
                {answer.year} · {answer.zodiac}年
              </div>
              <div className="seal-date" data-tool-output="chunjie-date">
                {answer.dateText}
              </div>
              <div className="seal-meta">
                农历正月初一 · {answer.weekday} · {t.daysPrefix}
                {answer.days}
                {t.daysSuffix}
              </div>
            </>
          ) : (
            <div className="seal-year">春节 · 农历正月初一</div>
          )}
        </div>
      </div>

      <div className="tool-actions">
        <button
          type="button"
          className={`btn-primary copy-answer${copied ? " ok" : ""}`}
          onClick={onCopy}
          aria-label="复制春节日期答案"
        >
          {copied ? t.copiedButton : t.copyAnswerButton}
        </button>
      </div>

      {answer ? (
        <div
          className="cd"
          data-tool="chunjie-daojishi-countdown-timer"
          data-capability="chunjie-countdown"
          data-operation="text-transform"
          data-state="success"
          data-countdown="live"
          aria-label="距离下一个春节（农历正月初一）倒计时，逐秒更新"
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
