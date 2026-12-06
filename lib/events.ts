// Anonymous aggregate event reporting. Every event is an anonymous count
// POSTed to the site's own Worker (POST /api/_site/events, kept in D1).
// Aggregate mode: no cookie, no sessionStorage, no localStorage — nothing is
// kept in the browser to measure with (owner-accounts.md, "Events").
type Props = Record<string, unknown>;

let jobReported = false;

function randomId(prefix: string): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return prefix + [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function attemptId(): string {
  return randomId("att_");
}

export function track(name: string, props: Props = {}, attempt: string | null = null): void {
  try {
    const body = JSON.stringify({
      id: randomId("ev_"),
      name,
      attempt_id: attempt,
      props,
      path: location.pathname,
      created_at: new Date().toISOString(),
    });
    void fetch("/api/_site/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // measuring never breaks the page
  }
}

// page_view with {entrance: true} when it opens a visit: the referrer is
// empty or another host, and the page was not reloaded. Nothing is kept in
// the browser for it.
export function reportPageView(): void {
  let sameHost = false;
  try {
    sameHost = !!document.referrer && new URL(document.referrer).host === location.host;
  } catch {
    sameHost = false;
  }
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  const entrance = !sameHost && nav?.type !== "reload";
  track("page_view", { entrance });
}

// tool_job, once per page-load attempt, at the visitor's first action after
// the result (here: copying the answer or a blessing — saving the result).
export function reportToolJob(props: Props, attempt: string | null = null): void {
  if (jobReported) return;
  jobReported = true;
  track("tool_job", props, attempt);
}
