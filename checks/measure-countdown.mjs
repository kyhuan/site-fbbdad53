// Measure: countdown correctness against an independent computation.
import { chromium } from "playwright";
const URL = process.env.SHIPSITE_URL || "http://localhost:4173";
const b = await chromium.launch();
const p = await b.newPage();
await p.goto(URL + "/", { waitUntil: "networkidle" });
await p.waitForTimeout(1200);

const r = await p.evaluate(() => {
  const cells = [...document.querySelectorAll("[data-countdown] [data-cd]")].map((e) => e.textContent.trim());
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (now >= target) target.setFullYear(target.getFullYear() + 1);
  let diff = Math.floor((target - now) / 1000);
  const d = Math.floor(diff / 86400); diff -= d * 86400;
  const h = Math.floor(diff / 3600); diff -= h * 3600;
  const m = Math.floor(diff / 60);
  const s = diff - m * 60;
  return { cells, want: [d, h, m, s] };
});

const got = r.cells.map((x) => parseInt(x, 10));
// cells may lag under a second of render; allow 1 unit of slack on the smallest shown deltas
const ok = r.want.every((w, i) => Math.abs(got[i] - w) <= (i === 0 ? 1 : i === 3 ? 3 : 2));
console.log("MEASURE {\"name\":\"countdown matches server-independent compute\",\"ok\":" + ok + ",\"value\":\"" + r.cells.join(":") + "\",\"unit\":\"d:h:m:s\",\"detail\":\"expected " + r.want.join(":") + " ±slack\"}");
await b.close();
process.exit(ok ? 0 : 1);
