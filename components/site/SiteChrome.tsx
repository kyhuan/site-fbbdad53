// The site's shared chrome: header and footer. Server components — every
// page renders them; the words come from lib/ui-strings, the links and
// groups from lib/site-config.
"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { SiteConfig } from "../../lib/site-config";
import { uiStringsFor } from "../../lib/ui-strings";
import { reportPageView } from "../../lib/events";

type HeaderProps = { config: SiteConfig; currentPath?: string };
type FooterProps = { config: SiteConfig };

function normalizePath(href: string, currentPath: string): boolean {
  const a = href.endsWith("/") ? href : `${href}/`;
  const b = currentPath.endsWith("/") ? currentPath : `${currentPath}/`;
  return a === b;
}

export function SiteHeader({ config, currentPath }: HeaderProps) {
  const pathname = usePathname();
  const path = currentPath ?? pathname ?? "/";
  // One anonymous page_view per load, marked as an entrance when it opens a
  // visit (referrer is another host or empty, not a reload).
  useEffect(() => {
    reportPageView();
  }, [pathname]);
  const t = uiStringsFor(config.language ?? "zh");
  const nav = config.nav ?? [];
  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <div className="site-header">
        <div className="wrap bar-wrap">
          <header className="site-header-bar bar">
            <a className="brand" href="/">
              {config.brandLogo ? (
                <img className="seal-mark" src={config.brandLogo} alt="" width={34} height={34} />
              ) : (
                <span className="seal-mark" aria-hidden="true" style={{ width: 34, height: 34 }} />
              )}
              <span>{config.brandName ?? t.brandName}</span>
            </a>
            <nav className="nav-links" aria-label={t.navLabel}>
              {nav.map((link) => {
                const current = normalizePath(link.href, path);
                return (
                  <a key={link.href} href={link.href} aria-current={current ? "page" : undefined}>
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </header>
        </div>
      </div>
    </>
  );
}

export function SiteFooter({ config }: FooterProps) {
  const t = uiStringsFor(config.language ?? "zh");
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fcols">
          {(config.footerGroups ?? []).map((group) => (
            <div key={group.title}>
              <strong>{group.title}</strong>
              {group.links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
        <p className="note">{config.footerNote ?? t.footerNote}</p>
      </div>
    </footer>
  );
}
