import { chromium, webkit } from "playwright";

const URL = process.env.SHIPSITE_URL || "http://localhost:4173";
const browser = process.env.SHIPSITE_BROWSER || "chromium";

const results = { controls: [], downloads: [], share: undefined, overflow: [], consoleErrors: [], failedRequests: [] };
let ok = true;
const mark = (name, passed, detail) => { results.controls.push({ name, ok: !!passed, detail }); if (!passed) ok = false; };

let b;
try {
  const engine = browser === "webkit" ? webkit : chromium;
  b = await engine.launch();
} catch (e) {
  mark("browser-launch", false, String(e).slice(0, 80));
  console.log("VERIFY_LIVE " + JSON.stringify(results));
  process.exit(1);
}
const errors = [];
const failed = [];

async function newPage(ctx) {
  const p = await ctx.newPage();
  p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  p.on("requestfailed", (r) => { const u = r.url(); if (u.startsWith(URL) || u.startsWith("/")) failed.push(u); });
  p.on("response", (r) => { if (r.url().startsWith(URL) && r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
  return p;
}

// goto that never throws: "load" + settle, falls back from networkidle
async function open(p, path) {
  try {
    await p.goto(URL + path, { waitUntil: "networkidle", timeout: 20000 });
  } catch {
    await p.goto(URL + path, { waitUntil: "load", timeout: 20000 }).catch(() => {});
    await p.waitForTimeout(1500);
  }
}

// Independent countdown compute (local midnight Dec 25, visitor's clock)
function wantParts() {
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (now >= target) target.setFullYear(target.getFullYear() + 1);
  let diff = Math.floor((target - now) / 1000);
  const d = Math.floor(diff / 86400); diff -= d * 86400;
  const h = Math.floor(diff / 3600); diff -= h * 3600;
  const m = Math.floor(diff / 60);
  const s = diff - m * 60;
  return [d, h, m, s];
}

// --- Desktop run: home tool ---
try {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await newPage(ctx);
  await open(p, "/");

  // Answer card visible with real date
  const card = p.locator("[data-tool-output]");
  await card.waitFor({ state: "visible", timeout: 10000 });
  const cardText = await card.innerText();
  mark("answer-card", /12月25日/.test(cardText) && /星期/.test(cardText), cardText.slice(0, 60));

  // Countdown anchored to the visitor's clock (build-time SSR must not linger)
  await p.waitForTimeout(1500);
  const cells = await p.evaluate(() => [...document.querySelectorAll("[data-countdown] [data-cd]")].map((e) => parseInt((e.textContent || "").trim(), 10)));
  const want = wantParts();
  const drift = cells.every((v, i) => Math.abs(v - want[i]) <= (i === 3 ? 3 : 1));
  mark("countdown-anchored", drift, `dom ${cells.join(":")} vs clock ${want.join(":")}`);
  const s1 = cells[3];
  await p.waitForTimeout(1600);
  const cells2 = await p.evaluate(() => [...document.querySelectorAll("[data-countdown] [data-cd]")].map((e) => parseInt((e.textContent || "").trim(), 10)));
  mark("countdown-ticks", cells2[3] !== s1, `${s1} -> ${cells2[3]}`);

  // Copy answer button (clipboard permissions exist only in chromium)
  if (browser !== "webkit") {
    await p.context().grantPermissions(["clipboard-read", "clipboard-write"], { origin: URL });
    const copyBtn = p.locator("button[data-copy-answer]").first();
    if (await copyBtn.count()) {
      await copyBtn.click();
      await p.waitForTimeout(400);
      let clip = "";
      try { clip = await p.evaluate(() => navigator.clipboard.readText()); } catch {}
      mark("copy-answer", /12月25日/.test(clip) || /圣诞/.test(clip), clip.slice(0, 50));
    } else mark("copy-answer", false, "no button[data-copy-answer]");
  }

  // First screen: tool output + primary action within the viewport
  // (measured BEFORE any scrollIntoView below, so the tool card is at its natural position)
  const fit = await p.evaluate(() => {
    const els = [...document.querySelectorAll("[data-tool-output], .tool-box")];
    return els.length > 0 && els.every((e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight; });
  });
  mark("first-screen-fit", fit, "tool card within 900px viewport");

  // Blessings copy buttons (.bless cards with .copy-btn)
  const bBtns = p.locator(".bless .copy-btn, [data-blessing] .copy-btn, [data-copy-blessing]");
  const n = await bBtns.count();
  mark("blessings-present", n >= 3, `${n} buttons`);
  if (n && browser !== "webkit") {
    await bBtns.first().scrollIntoViewIfNeeded();
    await bBtns.first().click();
    await p.waitForTimeout(400);
    let clip = "";
    try { clip = await p.evaluate(() => navigator.clipboard.readText()); } catch {}
    mark("copy-blessing", clip.length > 5, clip.slice(0, 40));
  }

  // Overflow
  const ow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (ow > 0) { results.overflow.push(`desktop:${ow}px`); ok = false; }
  await ctx.close();
} catch (e) {
  mark("desktop-run", false, String(e).slice(0, 120));
}

// --- Mobile run: home, contact ---
try {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => { delete Navigator.prototype.gpu; });
  const p = await newPage(ctx);
  await open(p, "/");
  await p.locator("[data-tool-output]").waitFor({ state: "visible", timeout: 10000 });
  mark("mobile-answer", true, "answer card visible at 390");
  const ow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (ow > 0) { results.overflow.push(`mobile-home:${ow}px`); ok = false; }

  // contact form: wait until the status line reports a stored/failed outcome
  await open(p, "/contact/");
  await p.fill('input[name="email"]', "test@example.com");
  await p.fill('textarea[name="message"]', "自动化测试消息，请忽略。");
  const status = p.locator("[data-shipsite-status]");
  const before = (await status.innerText()).trim();
  await p.click('form[data-shipsite-contact] button[type="submit"]');
  let st = before;
  try {
    await p.waitForFunction(
      (prev) => {
        const el = document.querySelector("[data-shipsite-status]");
        return el && el.textContent && el.textContent.trim() !== prev && /存|收到|感谢|失败|错误/.test(el.textContent);
      },
      before,
      { timeout: 15000 }
    );
    st = (await status.innerText()).trim();
  } catch {}
  mark("contact-form", /存|收到|感谢/.test(st), st.slice(0, 60));
  const ow2 = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (ow2 > 0) { results.overflow.push(`mobile-contact:${ow2}px`); ok = false; }

  // legal pages open
  for (const path of ["/privacy/", "/terms/"]) {
    const r = await p.goto(URL + path, { waitUntil: "load", timeout: 20000 });
    mark(`page ${path}`, r.status() === 200, `status ${r.status()}`);
    const ow3 = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (ow3 > 0) { results.overflow.push(`mobile ${path}:${ow3}px`); ok = false; }
  }
  await ctx.close();
} catch (e) {
  mark("mobile-run", false, String(e).slice(0, 120));
}

results.consoleErrors = errors.filter((e) => !/Report Only|report-only/.test(e));
results.failedRequests = [...new Set(failed)];
if (results.consoleErrors.length || results.failedRequests.length) ok = false;
await b.close().catch(() => {});
console.log("VERIFY_LIVE " + JSON.stringify(results));
process.exit(ok ? 0 : 1);
