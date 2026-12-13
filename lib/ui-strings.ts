// The words the site's own code writes, in every language the site serves.
// Page copy lives in content/*.json. Everything else a visitor reads comes
// from here: a tool's labels, buttons, placeholders, progress and result
// states, error messages and their fixes, aria-labels, the header's and the
// footer's own words. A component never writes a sentence inline.
//
// The site is Chinese (siteConfig.language = "zh"); pages pass
// uiStringsFor(siteConfig.language) to their client tools.

/** Every string the site's code uses, in the primary language. */
const primary = {
  skipToContent: "跳到正文",
  brandName: "圣诞节",
  navHome: "首页",
  navContact: "联系我们",

  toolLabel: "圣诞节日期与倒计时",
  sealWord: "印",
  sealYearSuffix: "圣诞节",
  daysPrefix: "距今",
  daysSuffix: "天",
  countdownAria: "距离圣诞节倒计时",
  unitDays: "天",
  unitHours: "时",
  unitMinutes: "分",
  unitSeconds: "秒",

  copyButton: "复制",
  copiedButton: "已复制",
  copyAriaPrefix: "复制祝福语：",
  copyAnswerButton: "复制答案",
  copyAnswerAria: "复制圣诞节的日期答案",

  formEmailLabel: "你的邮箱（用于回复）",
  formMessageLabel: "想说的内容",
  formSubmit: "发送留言",
  formSending: "正在发送…",
  formStatusIdle: "",
  formStatusOk: "留言已收到，我们会尽快查看回复。",
  formStatusError: "发送失败，请稍后再试一次。",
  formStatusInvalid: "请填写邮箱和留言内容再发送。",

  formTitle: "给我们留言",
  faqHeading: "常见问题",
  backToTool: "回到日期与倒计时",
  lastUpdated: "最后更新：",
  blessingsClosingTitle: "祝福选好，把日子算准",
  blessingsClosingLine: "挑定要发的那条之后，回首页看一眼今年圣诞节的日期、星期与逐秒倒计时，日子对上了再发出去，祝福才赶上时节。",
  contactClosingTitle: "留言之外，日期随时可查",
  navLabel: "主导航",
  footerNote: "",
} satisfies Record<string, string>;

export type UiStringKey = keyof typeof primary;
export type UiStrings = Record<UiStringKey, string>;

/** Each secondary language, keyed by its locale code. The site serves only
 * zh today; a key left out shows the primary text. */
const translations: Record<string, Partial<UiStrings>> = {};

/** The strings of one language, the primary text filling any key it lacks. */
export function uiStringsFor(language: string): UiStrings {
  const code = (language || "").trim().toLowerCase();
  const own = translations[code] ?? translations[code.split("-")[0]] ?? {};
  return { ...primary, ...own } as UiStrings;
}

/** Fill "{name}" slots: formatMessage(t.toolErrorTooLarge, { limit: "50 MB" }). */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) => (name in values ? String(values[name]) : slot));
}

/** A number as this language writes it. */
export function formatNumber(value: number, language: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(language || "en", options).format(value);
}
