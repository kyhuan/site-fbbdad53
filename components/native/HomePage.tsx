// The home page: the date answer + countdown tool on the first screen,
// then the page's sections in the approved order, FAQ, and a closing
// that returns to the tool.
import type { NativeRouteProps } from "./registry";
import type { PageSection } from "../../lib/content";
import TableBlock from "../site/TableBlock";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import XmasTool from "../site/XmasTool";
import Blessings from "../site/Blessings";
import { InlineText, Body } from "../site/InlineText";

import { uiStringsFor } from "../../lib/ui-strings";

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
      {/* Where the home answers 由来 or 习俗 in one sentence, hand the reader
          to the deep page that carries both searches in full. */}
      {section.id === "origin" ? (
        <p>
          <a className="src-link" href="/shengdanjie-youlai/">
            → 圣诞节的由来全文
          </a>
        </p>
      ) : null}
      {section.id === "customs" ? (
        <p>
          <a className="src-link" href="/shengdanjie-youlai/">
            → 圣诞节的由来与习俗全文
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
          <p>
            <a className="src-link" href="/chunjie-daojishi/">
              下一个大节：春节倒计时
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
            <div className="hero-copy">
              <h1>{content.h1}</h1>
            </div>
            <div className="hero-tool">
              <XmasTool strings={t} />
            </div>
            {content.heroText ? (
              <div className="lede">
                <Body text={content.heroText} />
              </div>
            ) : null}
          </section>

          {sections.map((section) => (
            <section className={`section${section.id === "date-answer" ? " cols" : ""}`} key={section.id} id={section.id}>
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
