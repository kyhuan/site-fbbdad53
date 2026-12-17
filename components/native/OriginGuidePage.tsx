// The 圣诞节的由来 article: the reader lands to follow one timeline
// (origin → why 12月25日 → Santa → tree → China), so each section renders
// its approved prose, then its table / figure / steps in the shared doc
// column, FAQ after, then the way back to the home tool — the same family
// as the 圣诞祝福语 guide.
import type { NativeRouteProps } from "./registry";
import type { PageSection, PageTable } from "../../lib/content";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { InlineText, Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";

// Same table rendering the home uses: .ss-table inside .table-wrap, the
// row's source link on the last cell when the copy carries one.
function TableBlock({ table }: { table: PageTable }) {
  return (
    <div className="table-wrap">
      <table className="ss-table">
        {table.caption ? <caption>{table.caption}</caption> : null}
        <thead>
          <tr>
            {table.columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.cells.map((cell, j) => (
                <td key={j}>
                  <InlineText text={cell} />
                  {j === row.cells.length - 1 && row.sourceUrl ? (
                    <>
                      {" "}
                      <a
                        className="src-link"
                        href={row.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={row.sourceLabel ?? "来源"}
                      >
                        {row.sourceLabel ?? "来源"}
                      </a>
                    </>
                  ) : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Body first, then the visual break (figure / table) where the brief puts
// it, then the scannable points — a run of plain prose never gets long.
function SectionContent({ section }: { section: PageSection }) {
  return (
    <>
      <div className="prose doc-body">
        <h2 className="section-title">{section.title}</h2>
        <Body text={section.body} />
        {section.table ? <TableBlock table={section.table} /> : null}
        {section.items ? (
          <ul className="doc-points">
            {section.items.map((item) => (
              <li key={item.title}>
                <strong>{item.title}：</strong>
                <InlineText text={item.body} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {section.image ? (
        <figure>
          <img src={section.image.src} alt={section.image.alt} loading="lazy" />
          {section.image.caption ? <figcaption>{section.image.caption}</figcaption> : null}
        </figure>
      ) : null}
      {section.steps ? (
        <ul className="doc-points">
          {section.steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}：</strong>
              <InlineText text={step.body} />
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

const CLOSING_TITLE = "回到首页查今年日期与倒计时";
const CLOSING_TEXT =
  "首页答案卡与逐秒倒计时随时现算今年的日期、星期、农历与剩余天数，点一下答案卡即可整段复制带走——查完圣诞节的由来，日期也随手可查。";

export default function OriginGuidePage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language ?? "zh");
  const sections = content.sections ?? [];
  const ctas = content.ctas ?? [];
  const primary = ctas.find((c) => c.primary) ?? ctas[0];
  const secondary = ctas.filter((c) => c !== primary);

  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main" className="wrap doc">
        <article>
          <h1>{content.h1}</h1>
          {content.heroText ? (
            <p className="doc-lede">
              <InlineText text={content.heroText} />
            </p>
          ) : null}

          {/* The page's 常见问题 live inside「关于圣诞老人的常见问题」—
              the frozen_copy_cut ruling keeps every question and answer
              (content.faq untouched) while the bare footer section goes. */}
          {sections.map((section) => (
            <section className="section" key={section.id} id={section.id}>
              <SectionContent section={section} />
              {section.id === "shengdanlaoren" &&
              content.faq &&
              content.faq.length > 0 ? (
                <div className="faq-list">
                  {content.faq.map((qa) => (
                    <div key={qa.question}>
                      <h3>{qa.question}</h3>
                      <p>
                        <InlineText text={qa.answer} />
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          ))}

          {/* The page ends on the site's own job — back to the home tool's
              answer card and countdown — with the neighbour guide as the
              quiet second path. */}
          <section className="section closing-section" aria-label={CLOSING_TITLE}>
            <div className="closing">
              <h2>{CLOSING_TITLE}</h2>
              <p>
                <InlineText text={CLOSING_TEXT} />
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
        </article>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
