// The home page: the date answer + countdown tool on the first screen,
// then the page's sections in the approved order, FAQ, and a closing
// that returns to the tool.
import type { NativeRouteProps } from "./registry";
import type { PageSection, PageTable } from "../../lib/content";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import XmasTool from "../site/XmasTool";
import Blessings from "../site/Blessings";
import { InlineText, Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";

// Figures the approved drawing pairs with the sections (real photos of the
// site's own image set; each caption states what is in the frame).
const FIGURES: Record<string, { src: string; alt: string; caption: string }> = {
  origin: {
    src: "/images/christmas-tree-lights.png",
    alt: "挂满暖色灯串的圣诞树",
    caption: "挂满暖色灯串的圣诞树：12月25日前后，家里和街头最常见的圣诞景象。",
  },
  customs: {
    src: "/images/snowy-christmas-street.png",
    alt: "雪夜里有灯饰的街道",
    caption: "雪夜里的街道灯饰：圣诞节前后的城市街景。",
  },
  "blessings-preview": {
    src: "/images/christmas-gifts-red.png",
    alt: "红色包装的圣诞礼物",
    caption: "红色包装的圣诞礼物：写祝福语时最常见的送礼物象。",
  },
};

function TableBlock({ table }: { table: PageTable }) {
  const checked = table.lastCheckedAt ? table.lastCheckedAt.slice(0, 10) : null;
  return (
    <div className="table-wrap">
      <table className="ss-table">
        {table.caption ? (
          <caption>
            {table.caption}
            {checked ? (
              <>
                （<time dateTime={checked}>核对于 {checked}</time>）
              </>
            ) : null}
          </caption>
        ) : null}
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
                        aria-label={row.sourceLabel ?? "万年历来源"}
                      >
                        {row.sourceLabel ?? "万年历来源"}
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

function SectionContent({ section }: { section: PageSection }) {
  return (
    <>
      <div className="prose doc-body">
        <h2 className="section-title">{section.title}</h2>
        <Body text={section.body} />
        {section.items && section.id !== "blessings-preview" ? (
          <ul className="doc-points">
            {section.items.map((item) => (
              <li key={item.title}>
                <strong>{item.title}：</strong>
                <InlineText text={item.body} />
              </li>
            ))}
          </ul>
        ) : null}
        {section.table && section.id !== "date-answer" ? <TableBlock table={section.table} /> : null}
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
      </div>
      {FIGURES[section.id] ? (
        <figure>
          <img src={FIGURES[section.id].src} alt={FIGURES[section.id].alt} loading="lazy" />
          <figcaption>{FIGURES[section.id].caption}</figcaption>
        </figure>
      ) : null}
      {/* Where the home answers 由来 in brief, hand the reader to the
          deep timeline page that carries this search need. */}
      {section.id === "origin" ? (
        <p>
          <a className="src-link" href="/shengdanjie-youlai/">
            这条线从起源、12月25日的来历到圣诞老人与圣诞树，再到传入中国，逐段讲清、关键处标明来源 → 圣诞节的由来全文
          </a>
        </p>
      ) : null}
      {section.id === "date-answer" && section.table ? <TableBlock table={section.table} /> : null}
      {section.id === "blessings-preview" && section.items ? (
        <>
          <Blessings items={section.items} strings={uiStringsFor("zh")} />
          <p>
            <a className="src-link" href="/shengdanzhufuyu/">
              更多按对象分类的圣诞祝福语（家人、朋友、同事客户、恋人、朋友圈短句），每条点一下就能复制 → 圣诞祝福语大全
            </a>
          </p>
        </>
      ) : null}
    </>
  );
}

export default function HomePage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language ?? "zh");
  const sections = content.sections ?? [];
  const cta = content.ctas?.[0];

  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main">
        <div className="wrap">
          {/* First screen: headline + answer card + countdown, the tool itself. */}
          <section className="hero" id="tool">
            <div className="hero-bg" aria-hidden="true" style={{ backgroundImage: "url(/images/christmas-apples-winter.png)" }} />
            <div className="hero-copy">
              <h1>{content.h1}</h1>
            </div>
            <div className="hero-tool">
              <XmasTool strings={t} />
            </div>
            {content.heroText ? (
              <p className="lede">
                <InlineText text={content.heroText} />
              </p>
            ) : null}
          </section>

          {sections.map((section) => (
            <section className={`section${section.id === "customs" ? " cols flip" : section.id === "date-answer" || section.id === "origin" ? " cols" : ""}`} key={section.id} id={section.id}>
              <SectionContent section={section} />
            </section>
          ))}

          {content.faq && content.faq.length > 0 ? (
            <section className="section" id="s-faq">
              <h2 className="section-title">{t.faqHeading}</h2>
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
            </section>
          ) : null}

          {/* Compact close: the CTA alone. The tool is this page's top;
              no repeated heading is needed to say where the button goes. */}
          <section className="section closing-section" aria-label={t.backToTool}>
            <div className="closing closing-compact">
              <a className="btn-primary" href="#tool">
                {cta?.label ?? t.backToTool}
              </a>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
