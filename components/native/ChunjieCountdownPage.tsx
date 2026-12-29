// The 春节倒计时 page: the reader lands for one date — 下一个农历正月初一 —
// and one countdown, so the live tool sits on the first screen under
// #daojishi. The copy's 2027–2030 对照表 promise renders as a real table
// (dates verified against the HK Observatory tables, weekday computed,
// per-row source link, same convention as the home table), the blessing
// items copy with one tap, then the FAQ and the page's own calls. Same
// family as /yuandan-daojishi/: same header, footer, doc column and
// section rhythm.
import type { NativeRouteProps } from "./registry";
import type { PageSection, PageTable } from "../../lib/content";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { InlineText, Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";
import ChunjieTool from "../site/ChunjieTool";
import CopyLines from "../site/CopyLines";
import TableBlock from "../site/TableBlock";
import { CHUNJIE_DATES, chunjieZodiac } from "../../lib/chunjie";
import { WEEKDAYS_ZH } from "../../lib/xmas";

// Scannable points under a section body, the guides' shared shape.
function SectionPoints({ section }: { section: PageSection }) {
  if (!section.items || section.items.length === 0) return null;
  return (
    <ul className="doc-points">
      {section.items.map((item) => (
        <li key={item.title}>
          <strong>{item.title}：</strong>
          <InlineText text={item.body} />
        </li>
      ))}
    </ul>
  );
}

// Pure-calendar values, the 对照表 the copy promises: per-year date, weekday
// (computed) and 生肖, each row sourced to the year's HK Observatory table —
// the same per-row 来源 convention as the home multi-year table.
const CHUNJIE_YEARS = [2027, 2028, 2029, 2030];
const CHUNJIE_TABLE: PageTable = {
  caption: "2027–2030年春节日期与生肖对照",
  columns: ["年份", "春节（正月初一）", "星期", "生肖"],
  rows: CHUNJIE_YEARS.map((year) => {
    const [month, day] = CHUNJIE_DATES[year];
    const weekday = WEEKDAYS_ZH[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
    return {
      cells: [`${year}年`, `${month}月${day}日`, weekday, chunjieZodiac(year)],
      sourceUrl: `https://www.hko.gov.hk/tc/gts/time/calendar/text/files/T${year}c.txt`,
      sourceLabel: "香港天文台对照表",
    };
  }),
};

export default function ChunjieCountdownPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language ?? "zh");
  const sections = content.sections ?? [];
  // The copy's first section is the tool's own (#daojishi): the tool renders
  // inside it. The blessing groups copy one tap each, like the sister pages.
  const toolSection = sections.find((s) => s.id === "daojishi");
  const rest = sections.filter((s) => s !== toolSection);
  const ctas = content.ctas ?? [];
  const primary = ctas.find((c) => c.primary) ?? ctas[0];
  const secondary = ctas.filter((c) => c !== primary);
  const faq = content.faq ?? [];

  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main" className="wrap doc">
        <article>
          {/* The tool is the first screen: title, then the live countdown.
              The lede explains what it does — under the tool, not above it. */}
          <h1>{content.h1}</h1>

          {toolSection ? (
            <section className="section" id={toolSection.id}>
              <ChunjieTool strings={t} />
              {content.heroText ? (
                <p className="doc-lede">
                  <InlineText text={content.heroText} />
                </p>
              ) : null}
              {route.lastModified ? (
                <p className="doc-updated">
                  <time dateTime={route.lastModified.slice(0, 10)}>
                    {t.lastUpdated}
                    {route.lastModified.slice(0, 10)}
                  </time>
                </p>
              ) : null}
              <div className="prose doc-body">
                <h2 className="section-title">{toolSection.title}</h2>
                <Body text={toolSection.body} />
              </div>
            </section>
          ) : null}

          {rest.map((section) => (
            <section className="section" key={section.id} id={section.id}>
              <div className="prose doc-body">
                <h2 className="section-title">{section.title}</h2>
                <Body text={section.body} />
                {/* The copy promises the 2027–2030 对照表 here. */}
                {section.id === "rili" ? <TableBlock table={CHUNJIE_TABLE} /> : null}
              </div>
              {section.items && section.items.length > 0 ? (
                section.id === "zhufu" ? (
                  <CopyLines section={section} strings={t} />
                ) : (
                  <SectionPoints section={section} />
                )
              ) : null}
            </section>
          ))}

          {faq.length > 0 ? (
            <section className="section" id="changjian-wenti">
              <div className="prose doc-body">
                <h2 className="section-title">{t.faqHeading}</h2>
                {faq.map((qa) => (
                  <div key={qa.question}>
                    <h3>{qa.question}</h3>
                    <Body text={qa.answer} />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* The copy's own calls: back to the home countdown, then the
              Christmas countdown page. */}
          {primary || secondary.length > 0 ? (
            <section className="section closing-section" id="xiangguan" aria-label="相关页面">
              <div className="closing">
                {primary ? (
                  <div className="action">
                    <a className="btn-primary" href={primary.href}>
                      {primary.label}
                    </a>
                  </div>
                ) : null}
                {secondary.length > 0 ? (
                  <div className="action action-secondary">
                    {secondary.map((cta) => (
                      <a key={cta.href} className="src-link" href={cta.href}>
                        {cta.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </section>
          ) : null}
        </article>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
