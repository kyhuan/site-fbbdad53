// The 圣诞节倒计时 page: the reader lands for one number — 天/时/分/秒 to
// 2026年12月25日 — so the live tool sits on the first screen under the
// anchor #daojishi, the approved sections explain around it, then the FAQ
// and the way back to the origin guide and the blessings. Same family as
// the guide pages: same header, footer, doc column, section rhythm.
import type { NativeRouteProps } from "./registry";
import type { PageSection } from "../../lib/content";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { InlineText, Body } from "../site/InlineText";
import { uiStringsFor } from "../../lib/ui-strings";
import CountdownTool from "../site/CountdownTool";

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

export default function CountdownPage({ route, content, config }: NativeRouteProps) {
  const t = uiStringsFor(config.language ?? "zh");
  const sections = content.sections ?? [];
  // The copy's first section is the tool's own ("距2026年圣诞节还有多久"):
  // its anchor is the tool, so the tool renders inside it, before its prose.
  const toolSection = sections.find((s) => s.id === "daojishi");
  const rest = sections.filter((s) => s !== toolSection);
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
              <CountdownTool strings={t} />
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
              </div>
              <SectionPoints section={section} />
            </section>
          ))}

          {/* The festival behind the number: the deep timeline page carries
              the origin this page only counts down to. Content sections sit
              before the questions, so the FAQ comes late and the page ends
              back at the tool. */}
          <section className="section" id="youlai-pointer" aria-label="圣诞节的由来">
            <p>
              <a className="src-link" href="/shengdanjie-youlai/">圣诞节的由来</a>
              ——为什么定在12月25日、圣诞老人与圣诞树从哪里来，这条线逐段讲清、关键处标明来源。
            </p>
          </section>

          {/* The year the countdown will roll to on 12月26日: the 2027
              lookup page gives that year's date, weekday and days left.
              Content sections sit before the questions, so the FAQ comes
              late and the page ends back at the tool. */}
          <section className="section" id="nian2027-detail" aria-label="2027年圣诞节">
            <p>
              <a className="src-link" href="/2027-nian-shengdanjie/">2027年圣诞节</a>
              ——12月26日起本页倒数的下一年：它的日期（12月25日星期六）、平安夜（12月24日星期五）与剩余天数单独成页。
            </p>
          </section>

          {/* The 2027 question as its own named section, not a generic FAQ
              shell: the only question the page answers after the tool is
              about next year's countdown, so it gets the section title. */}
          {faq.length > 0 ? (
            <section className="section" id="nian2027">
              <div className="prose doc-body">
                <h2 className="section-title">2027年圣诞节常见问答</h2>
                {faq.map((qa) => (
                  <div key={qa.question}>
                    <h3>{qa.question}</h3>
                    <Body text={qa.answer} />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* The page ends on its own job: copy the answer card, then pick a
              blessing to send with it — the copy's own two calls. */}
          <section className="section closing-section" aria-label="复制答案卡，接着挑祝福">
            <div className="closing">
              <h2>查完天数，把答案和祝福一起发出去</h2>
              <p>
                倒计时逐秒现算，答案卡随时可整段复制；发出去之前，先到圣诞祝福语挑一条合适的祝福。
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
