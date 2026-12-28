// The 2027年圣诞节 detail page: a calendar-driven year lookup — the reader
// lands for one year's answer (12月25日 星期六; 平安夜12月24日 星期五), so
// the key facts read as equal-width cards, the day count is computed live in
// the visitor's browser, then the year comparison and the timeline follow as
// cards too, then FAQ and the way to the countdown tool. Same family as the
// guide pages: same header, footer, doc column, section rhythm.
import type { NativeRouteProps } from "./registry";
import type { PageSection } from "../../lib/content";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { InlineText, Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";
import DaysUntil2027 from "../site/DaysUntil2027";

// Galleries (the key-answer facts, the year comparison, the timeline) render
// as equal-width cards, like the year table on the date guide; item bodies
// go through the same inline renderer as every body string.
const CARD_SECTIONS = new Set(["daan", "duizhao", "shijianxian"]);

// This section's copy computes the day count in the browser, so the live
// readout sits under its title, before the prose.
const LIVE_SECTION = "daojishi";

function SectionContent({ section, cards }: { section: PageSection; cards: boolean }) {
  return (
    <>
      <div className="prose doc-body">
        <h2 className="section-title">{section.title}</h2>
        {section.id === LIVE_SECTION ? <DaysUntil2027 /> : null}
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

export default function YearDetailPage({ route, content, config }: NativeRouteProps) {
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

          {sections.map((section) => (
            <section className="section" key={section.id} id={section.id}>
              <SectionContent section={section} cards={CARD_SECTIONS.has(section.id)} />
            </section>
          ))}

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

          {/* The page ends on its own job: this page's live count gives the
              days, the countdown tool gives the seconds and the copyable
              answer card — the copy's own calls, nothing duplicated. */}
          <section className="section closing-section" aria-label="天数之外，逐秒交给倒计时">
            <div className="closing">
              <h2>天数之外，逐秒的交给倒计时</h2>
              <p>
                这一页给的是2027年的日期、星期与剩余天数；距2026年12月25日的天、时、分、秒，倒计时页逐秒现算，答案卡可整段复制带走。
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
