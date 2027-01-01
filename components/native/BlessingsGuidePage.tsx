// The 圣诞祝福语 guide: the reader lands to pick one blessing by audience
// and copy it on the spot — so every group's copy body is followed directly
// by its copyable blessing cards, FAQ after, then the way back to the tool.
import type { NativeRouteProps } from "./registry";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import Blessings from "../site/Blessings";
import { Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";
import TableBlock from "../site/TableBlock";

// The five blessing groups don't share one layout: adjacent sections differ,
// so the page keeps rhythm (cards / two columns / open list / chips).
const BLESS_VARIANTS: Record<string, string | undefined> = {
  jiaren: undefined, // 基线：单列卡片
  pengyou: "open", // 开放列表，与「家人」的单列卡片区分
  "tongshi-kehu": "2col", // 双列卡片，与「朋友」的开放列表区分
  lianren: "quote", // 居中引文排法，与「同事客户」的开放列表区分
  pengyouquan: "chips", // 短句适合胶囊排法
};

export default function BlessingsGuidePage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language ?? "zh");
  const sections = content.sections ?? [];
  const cta = content.ctas?.[0];

  return (
    <>
      <SiteHeader config={config} currentPath={route.path} />
      <main id="main" className="wrap doc">
        <article>
          <h1>{content.h1}</h1>
          {content.heroText ? (
            <div className="doc-lede">
              <Body text={content.heroText} />
            </div>
          ) : null}
          {route.lastModified ? (
            <p className="doc-updated">
              <time dateTime={route.lastModified.slice(0, 10)}>
                {t.lastUpdated}
                {route.lastModified.slice(0, 10)}
              </time>
            </p>
          ) : null}

          {sections.map((section) => (
            <section className="section" key={section.id} id={section.id}>
              <div className="prose doc-body">
                <h2 className="section-title">{section.title}</h2>
                <Body text={section.body} />
                {section.table ? <TableBlock table={section.table} /> : null}
              </div>
              {section.items && section.items.length > 0 ? (
                <Blessings items={section.items} strings={t} variant={BLESS_VARIANTS[section.id]} />
              ) : null}
            </section>
          ))}

          {content.faq && content.faq.length > 0 ? (
            <section className="section" id="s-faq">
              <h2 className="section-title">{t.faqHeading}</h2>
              <div className="faq-list">
                {content.faq.map((qa) => (
                  <div key={qa.question}>
                    <h3>{qa.question}</h3>
                    <Body text={qa.answer} />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* End of page content: where the festival itself comes from —
              the deep timeline page carries this need in full. */}
          <section className="section" id="youlai-pointer" aria-label="圣诞节的由来">
            <p>
              <a className="src-link" href="/shengdanjie-youlai/">圣诞节的由来</a>
              ——为什么定在12月25日、圣诞老人与圣诞树从哪里来，这条线逐段讲清、关键处标明来源。
            </p>
          </section>

          {/* The number itself: the countdown page carries the days/hours/
              minutes/seconds task that dates every blessing sent. */}

          {/* The page ends on its own job: the blessings chosen, the tool that
              dates them — its own closing, not the other pages'. */}
          <section className="section closing-section" aria-label={t.blessingsClosingTitle}>
            <div className="closing">
              <h2>{t.blessingsClosingTitle}</h2>
              <p>{t.blessingsClosingLine}</p>
              {cta ? (
                <div className="action">
                  <a className="btn-primary" href={cta.href}>
                    {cta.label}
                  </a>
                </div>
              ) : null}
            </div>
          </section>

          {/* The season doesn't end with Christmas: a short pointer to the
              next two rounds of greetings (New Year's Day, then Spring
              Festival), kept in the content file as `afterward`. */}
          {content.afterward ? (
            <section className="section" id="shengdan-guohou" aria-label={content.afterward.title}>
              <div className="prose doc-body">
                <h2 className="section-title">{content.afterward.title}</h2>
                <Body text={content.afterward.body} />
              </div>
            </section>
          ) : null}
        </article>
      </main>
      <SiteFooter config={config} />
    </>
  );
}
