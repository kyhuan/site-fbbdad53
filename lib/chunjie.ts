// 春节（农历正月初一）的日期与倒计时数学，与 lib/xmas.ts、lib/yuandan.ts
// 同一套客户端现算模式：无请求、无构建期日期，页面打开即算。春节的公历
// 日期随农历逐年移动，所以这里带一张目标年表（2027–2030），逐日对照
// 香港天文台公曆與農曆對照表核对（T2027c–T2030c，本站引用的同一来源）。
import { WEEKDAYS_ZH } from "./xmas";

/** 春节（正月初一 00:00）的公历日期 [月, 日]，已与香港天文台对照表逐条核对。 */
export const CHUNJIE_DATES: Record<number, [number, number]> = {
  2027: [2, 6],
  2028: [1, 26],
  2029: [2, 13],
  2030: [2, 3],
};

// 生肖按农历年换，从正月初一起算；由公历年取模即可（2020 鼠 → 4）。
const ZODIAC_BY_MOD = ["猴", "鸡", "狗", "猪", "鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊"];

export function chunjieZodiac(year: number): string {
  return ZODIAC_BY_MOD[year % 12];
}

/** 下一个春节（正月初一 00:00 本地时间）：春节当天 00:00 起滚动到下一年。 */
export function chunjieTarget(now: Date): Date {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (let year = now.getFullYear(); year <= now.getFullYear() + 2; year += 1) {
    const md = CHUNJIE_DATES[year];
    if (!md) continue;
    const target = new Date(year, md[0] - 1, md[1], 0, 0, 0, 0);
    if (target.getTime() > today.getTime()) return target;
  }
  // 年表覆盖 2027–2030（与页面文案一致）；2030 年春节过后需延表，届时指向
  // 最后一个已核对目标，不猜未核对日期。
  return new Date(2030, 1, 3, 0, 0, 0, 0);
}

export type ChunjieAnswer = {
  /** the 春节 the countdown targets */
  year: number;
  /** "2027年2月6日" */
  dateText: string;
  /** 星期六 */
  weekday: string;
  /** 羊（当年生肖，按正月初一换） */
  zodiac: string;
  /** whole days from now to 00:00 (≥ 0, ceil) */
  days: number;
  /** ms from now to 00:00 (≥ 0) */
  ms: number;
};

/** The page's own answer card values, computed from the visitor's clock. */
export function chunjieAnswer(now: Date): ChunjieAnswer {
  const target = chunjieTarget(now);
  const year = target.getFullYear();
  const md = CHUNJIE_DATES[year];
  const month = md ? md[0] : target.getMonth() + 1;
  const day = md ? md[1] : target.getDate();
  const ms = Math.max(0, target.getTime() - now.getTime());
  const days = Math.max(0, Math.ceil(ms / 86_400_000));
  return {
    year,
    dateText: `${year}年${month}月${day}日`,
    weekday: WEEKDAYS_ZH[target.getDay()],
    zodiac: chunjieZodiac(year),
    days,
    ms,
  };
}
