// 圣诞节 date + countdown math. All computation runs in the visitor's
// browser (or at build time for the first paint) — no server, no keys.
import { Solar } from "lunar-typescript";

export const WEEKDAYS_ZH = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"] as const;

/** The Christmas this countdown points at: Dec 25 of the current year,
 * rolling over to next year from Dec 26 00:00 local time. */
export function xmasTarget(now: Date): Date {
  let year = now.getFullYear();
  const dayAfter = new Date(year, 11, 26, 0, 0, 0, 0);
  if (now >= dayAfter) year += 1;
  return new Date(year, 11, 25, 0, 0, 0, 0);
}

export type XmasAnswer = {
  year: number;
  dateText: string; // "2026年12月25日"
  weekday: string; // "星期五"
  lunarText: string; // "农历十一月十七" or "农历—"
  days: number; // whole days from now until the target midnight (0 on the day)
  ms: number; // milliseconds remaining (>= 0)
};

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function buildAnswer(target: Date, now: Date): XmasAnswer {
  const year = target.getFullYear();
  const ms = Math.max(0, target.getTime() - now.getTime());
  const days = Math.max(0, Math.ceil(ms / 86400000));
  let lunarText = "农历—";
  try {
    const lunar = Solar.fromYmd(year, 12, 25).getLunar();
    const month = lunar.getMonth();
    const day = lunar.getDayInChinese();
    const MONTH_CN = ["正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "腊"];
    const monthCn = month < 0 ? `闰${MONTH_CN[-month - 1]}` : MONTH_CN[month - 1];
    lunarText = `农历${monthCn}月${day}`;
  } catch {
    lunarText = "农历—";
  }
  return {
    year,
    dateText: `${year}年12月25日`,
    weekday: WEEKDAYS_ZH[target.getDay()],
    lunarText,
    days,
    ms,
  };
}

/** The countdown's answer: Dec 25 of the current year, rolling to next
 * year from Dec 26 00:00 (tool spec xmas-countdown: 天数始终为正数). */
export function xmasAnswer(now: Date): XmasAnswer {
  return buildAnswer(xmasTarget(now), now);
}

/** The answer card's fixed facts: this calendar year's Christmas (当年),
 * per tool spec xmas-date-answer. It never rolls over — only the ticking
 * row does, so the card always answers「当年12月25日是哪天」. Lunar
 * conversion uses lunar-typescript, which covers every reachable year. */
export function xmasCardAnswer(now: Date): XmasAnswer {
  return buildAnswer(new Date(now.getFullYear(), 11, 25, 0, 0, 0, 0), now);
}

export type CountdownParts = { days: string; hours: string; minutes: string; seconds: string };

export function countdownParts(ms: number): CountdownParts {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: String(Math.floor(total / 86400)),
    hours: pad2(Math.floor(total / 3600) % 24),
    minutes: pad2(Math.floor(total / 60) % 60),
    seconds: pad2(total % 60),
  };
}
