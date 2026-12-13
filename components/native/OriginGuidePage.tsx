// The 圣诞节的由来 article: the reader lands to follow one timeline
// (origin → why 12月25日 → Santa → tree → China), so each section renders
// its approved prose whole in the shared doc column, FAQ after, then the
// way back to the tool and its neighbour guide — the same family as the
// 圣诞祝福语 guide.
import type { NativeRouteProps } from "./registry";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { InlineText, Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";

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

          {sections.map((section) => (
            <section className="section" key={section.id} id={section.id}>
              <div className="prose doc-body">
                <h2 className="section-title">{section.title}</h2>
                <Body text={section.body} />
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

          {/* The page ends on the site's own job — the tool — with the
              neighbour guide as the quiet second path, the same closing
              section the other pages use. */}
          <section className="section closing-section" aria-label={t.backToTool}>
            <div className="closing">
              <h2>{t.backToTool}</h2>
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
