// The 圣诞节是几月几日 guide: the reader lands with one question — which date
// is Christmas — so the answer is in the lede, the year-by-year table reads
// as equal-width cards, the common phrasings follow as cards too, then FAQ
// and the way to the countdown tool. Same family as the guide pages: same
// header, footer, doc column, section rhythm.
import type { NativeRouteProps } from "./registry";
import type { PageSection } from "../../lib/content";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";

// Sections whose items are a gallery (the year table, the variant questions)
// render as equal-width cards; item bodies go through the same inline
// renderer as every body string, so copy stays renderable as written.
const CARD_SECTIONS = new Set(["zhunian-duizhao", "variants-answered", "ziji-hedui"]);

function SectionContent({ section, cards }: { section: PageSection; cards: boolean }) {
  return (
    <>
      <div className="prose doc-body">
        <h2 className="section-title">{section.title}</h2>
        <Body text={section.body} />
      </div>
      {cards && section.items && section.items.length > 0 ? (
        <div className="cards">
          {section.items.map((item) => (
            <div className="bless-card" key={item.title}>
              <div className="bless-text">
                <h3>{item.title}</h3>
                <Body text={item.body} />
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}

export default function DateGuidePage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language ?? "zh");
  const sections = content.sections ?? [];
  const ctas = content.ctas ?? [];
  const primary = ctas.find((c) => c.primary) ?? ctas[0];
  const secondary = ctas.filter((c) => c !== primary);
  const faq = content.faq ?? [];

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
              <SectionContent section={section} cards={CARD_SECTIONS.has(section.id)} />
            </section>
          ))}

          {/* The one year the table's rows don't answer in depth: the 2027
              lookup has its own page — date, weekday and the days still left
              for that year alone. */}
          <section className="section" id="nian2027-detail" aria-label="2027年圣诞节">
            <p>
              <a className="src-link" href="/2027-nian-shengdanjie/">2027年圣诞节</a>
              ——逐年表之外单独看这一年：12月25日星期六、平安夜12月24日星期五，距2027年12月25日还有几天也在这页实时现算。
            </p>
          </section>

          {faq.length > 0 ? (
            <section className="section" id="s-faq">
              <h2 className="section-title">{t.faqHeading}</h2>
              <div className="faq-list">
                {faq.map((qa) => (
                  <div key={qa.question}>
                    <h3>{qa.question}</h3>
                    <Body text={qa.answer} />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* The page ends on its own job: the table gives the date, the
              countdown tool gives the seconds still left — its own closing,
              not the other pages'. */}
          <section className="section closing-section" aria-label="日期对上之后，天数交给倒计时">
            <div className="closing">
              <h2>日期对上了，剩下的天数交给倒计时</h2>
              <p>
                逐年对照给的是日期和星期；还剩几天、几时、几分、几秒，倒计时页在浏览器里逐秒现算，答案卡可整段复制。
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
