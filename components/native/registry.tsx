import type { ComponentType } from "react";

import type { Route, SiteConfig } from "../../lib/site-config";

import type { PageContent } from "../../lib/content";

import HomePage from "./HomePage";
import BlessingsGuidePage from "./BlessingsGuidePage";
import OriginGuidePage from "./OriginGuidePage";
import CountdownPage from "./CountdownPage";
import YuandanCountdownPage from "./YuandanCountdownPage";
import ChunjieCountdownPage from "./ChunjieCountdownPage";
import DateGuidePage from "./DateGuidePage";
import YearDetailPage from "./YearDetailPage";
import ContactPage from "./ContactPage";
import PrivacyPage from "./PrivacyPage";
import TermsPage from "./TermsPage";

// AUTO-COMPOSED by the per-route native authoring pass — entries are
// merged per route from each accepted patch; hand edits are overwritten.
// An unregistered route renders the deterministic composition.

export type NativeRouteProps = {
  route: Route;
  content: PageContent;
  config: SiteConfig;
};

export const nativeRoutes: Record<string, ComponentType<NativeRouteProps>> = {
  "/": HomePage,
  "/shengdanzhufuyu/": BlessingsGuidePage,
  "/shengdanjie-youlai/": OriginGuidePage,
  "/shengdanjie-daojishi/": CountdownPage,
  "/yuandan-daojishi/": YuandanCountdownPage,
  "/chunjie-daojishi/": ChunjieCountdownPage,
  "/shengdanjie-shi-jiyueji/": DateGuidePage,
  "/2027-nian-shengdanjie/": YearDetailPage,
  "/contact/": ContactPage,
  "/privacy/": PrivacyPage,
  "/terms/": TermsPage,
};

