// The 元旦倒计时 page: the reader lands for one date — 每年1月1日 — and one
// countdown, so the live tool sits on the first screen under #daojishi, the
// approved sections explain around it (the copy's 2027–2031 对照表 promise
// renders as a real table), blessing lines copy with one tap, then the FAQ
// and the page's own closing. Same family as the other guide pages: same
// header, footer, doc column and section rhythm.
import type { NativeRouteProps } from "./registry";
import type { PageSection, PageTable } from "../../lib/content";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { InlineText, Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";
import YuandanTool from "../site/YuandanTool";
import CopyLines from "../site/CopyLines";
import TableBlock from "../site/TableBlock";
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

// Pure-calendar values, the 对照表 the copy promises: Jan 1 weekday per year.
const YUANDAN_YEARS = [2027, 2028, 2029, 2030, 2031];
const YEAR_TABLE: PageTable = {
  caption: "2027–2031年元旦日期对照",
  columns: ["年份", "元旦日期", "星期"],
  rows: YUANDAN_YEARS.map((year) => {
    const weekday = WEEKDAYS_ZH[new Date(Date.UTC(year, 0, 1)).getUTCDay()];
    return { cells: [`${year}年`, "1月1日", weekday] };
  }),
};

export default function YuandanCountdownPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language ?? "zh");
  const sections = content.sections ?? [];
  // The copy's first section is the tool's own (#daojishi): the tool renders
  // inside it. The copy's last section (收尾) is the closing-section, and the
  // blessing groups copy line by line instead of reading as bullet points.
  const toolSection = sections.find((s) => s.id === "daojishi");
  const closingSection = sections.find((s) => s.id === "shouwei");
  const rest = sections.filter((s) => s !== toolSection && s !== closingSection);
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
              <YuandanTool strings={t} />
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
              <SectionPoints section={toolSection} />
            </section>
          ) : null}

          {rest.map((section) => (
            <section className="section" key={section.id} id={section.id}>
              <div className="prose doc-body">
                <h2 className="section-title">{section.title}</h2>
                <Body text={section.body} />
                {/* The copy promises the per-year 星期 column here. */}
                {section.id === "nianfen-duizhao" ? <TableBlock table={YEAR_TABLE} /> : null}
              </div>
              {section.items && section.items.length > 0 ? (
                section.id === "zhufuyu" || section.id === "pengyouquan" ? (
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

          {/* The copy's own closing section carries the page's calls: back to
              the countdown, then the two sister pages. */}
          {closingSection ? (
            <section className="section closing-section" id={closingSection.id} aria-label={closingSection.title}>
              <div className="closing">
                <h2>{closingSection.title}</h2>
                <p>
                  <InlineText text={closingSection.body} />
                </p>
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
