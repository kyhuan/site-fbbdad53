// The contact page: the way to reach us lands where the eye lands — the
// form sits at the top, the reading sections follow beside and below it.
import type { NativeRouteProps } from "./registry";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import ContactForm from "../site/ContactForm";
import { InlineText, Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";

export default function ContactPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language ?? "zh");
  const sections = content.sections ?? [];
  const [first, ...rest] = sections;
  const cta = content.ctas?.[0];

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

        <div className="cols">
          <section className="section" id="s-form" aria-label={t.formTitle}>
            <h2 className="section-title">{t.formTitle}</h2>
            <ContactForm strings={t} />
          </section>
          <div className="prose doc-body" id={first.id} key={first.id}>
            {first ? (
              <>
                <h2 className="section-title">{first.title}</h2>
                <Body text={first.body} />
                {first.items ? (
                  <ul className="doc-points">
                    {first.items.map((item) => (
                      <li key={item.title}>
                        <strong>{item.title}</strong>
                        <span>
                          <InlineText text={item.body} />
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </>
            ) : null}
          </div>
        </div>

        {rest.map((section) => (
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

        {/* The page ends on the way back to the tool: its own closing
            wording, so the three closing sections are not one reused block. */}
        <section className="section closing-section" aria-label={t.contactClosingTitle}>
          <div className="closing">
            <h2>{t.contactClosingTitle}</h2>
            {cta ? (
              <div className="action">
                <a className="btn-primary" href={cta.href}>
                  {cta.label}
                </a>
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
