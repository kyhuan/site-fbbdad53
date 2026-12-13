// The privacy policy page: a calm reading document. Hero line, sections in
// the approved order, FAQ, and a way back to the tool.
import type { NativeRouteProps } from "./registry";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { InlineText, Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";
import TableBlock from "../site/TableBlock";

export default function PrivacyPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language ?? "zh");
  const cta = content.ctas?.[0];
  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main" className="wrap doc doc-centred">
        <article>
        <h1>{content.h1}</h1>
        {content.heroText ? (
          <p className="doc-lede">
            <InlineText text={content.heroText} />
          </p>
        ) : null}
        {(content.sections ?? []).map((section) => (
          <section className="section" key={section.id} id={section.id}>
            <h2 className="section-title">{section.title}</h2>
            <div className="doc-body">
              <Body text={section.body} />
              {section.items ? (
                <ul className="doc-points">
                  {section.items.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong>
                      <span>
                        <InlineText text={item.body} />
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.table ? <TableBlock table={section.table} /> : null}
            </div>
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
        <div className="closing">
          {cta ? (
            <div className="action">
              <a className="btn-primary" href={cta.href}>
                {cta.label}
              </a>
            </div>
          ) : null}
        </div>
        </article>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
