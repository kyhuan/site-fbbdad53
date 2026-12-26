// 元旦（公历新年，1月1日）的日期与倒计时数学，与 lib/xmas.ts 同一套
// 客户端现算模式：无请求、无构建期日期，页面打开即算。元旦没有农历
// 成分——它是纯公历节日，所以这里不引入农历库。
import { WEEKDAYS_ZH } from "./xmas";

/** 下一个元旦（1月1日 00:00 本地时间）：1月2日 00:00 起滚动到下一年。 */
export function yuandanTarget(now: Date): Date {
  let year = now.getFullYear();
  const dayAfter = new Date(year, 0, 2, 0, 0, 0, 0);
  if (now >= dayAfter) year += 1;
  return new Date(year, 0, 1, 0, 0, 0, 0);
}

export type YuandanAnswer = {
  /** the Jan 1 the countdown targets */
  year: number;
  /** "2027年1月1日" */
  dateText: string;
  /** 星期五 */
  weekday: string;
  /** whole days from now to 00:00 (≥ 0, ceil) */
  days: number;
  /** ms from now to 00:00 (≥ 0) */
  ms: number;
};

/** The page's own answer card values, computed from the visitor's clock. */
export function yuandanAnswer(now: Date): YuandanAnswer {
  const target = yuandanTarget(now);
  const year = target.getFullYear();
  const ms = Math.max(0, target.getTime() - now.getTime());
  const days = Math.max(0, Math.ceil(ms / 86_400_000));
  return {
    year,
    dateText: `${year}年1月1日`,
    weekday: WEEKDAYS_ZH[target.getDay()],
    days,
    ms,
  };
}
