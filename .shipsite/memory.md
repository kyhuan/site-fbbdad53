# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
_(none yet)_

## Product decisions
- 2026-12-06 · Maker chose build: On the / multi-year table (2026–2030), every row's 来源 citation is a page that actually displays that row's year, date, weekday and lunar value: 2026 stays on th — why: QA blocked launch on one finding: the multi-year table's 2027–2029 rows cite https://wannianrili.bmcx.com/shengdanjie__jieri/, which only shows the current year (verified live: the page states only 2026年12月25日 星期五 农历十一月十七). The values are c (from run_47bd70d1-4b1-infra-qa)

## Open issues
- 2026-12-17 · /shengdanjie-youlai 的四个「答案在上文」页脚 FAQ（page.faq 数组）已按 growth record strat-2026-12-17-239da277 从 content/shengdanjie-youlai.json 删除，问题措辞在保留小节里已全部覆盖，无内容可并入；改动留在工作树中 — why: frozen_copy_cut 以上一通过提交为基线拒绝 FAQ 4→0，与该 growth record 的删除指令冲突，需平台刷新冻结基线后此树即可过检；copy-freeze.md 本身不含此页 FAQ（grep 无匹配） (from run_1ec45758-fe7)
- 2026-12-06 · 首页渲染稿两栏次序与 first_screen_brief 相反（标题在右、印章卡在左）；文档已定为标题左五列、印章卡右七列，工程师需按文档而非渲染稿排布 — why: render_draft 是唯一一次绘制，不再重画；以契约文字为准 (from run_ddf1c84a-a88)

## Lessons
- 2026-12-26 · The Christmas answer card must be pinned to the current calendar year (当年, xmasCardAnswer in lib/xmas.ts) while only the ticking countdown row rolls to next year from 12月26日 — the two tool specs split it that way. The ac — why: The real clock crossing 12月26日 made the rolling card show 2027 values and failed sample answer-2026 (quick_check full, this run); the toolSpecs for xmas-date-answer (当年答案卡) and xmas-countdown (跨年自动切换、天数始终为正数) require the split, and frozen copy everywhere says  (from run_6f552720-767)
- 2026-12-17 · /shengdanjie-youlai 四条「答案在上文」指针 FAQ 已彻底删除（content JSON 的 faq 数组 4→0，OriginGuidePage 的渲染死代码同删），frozen_copy_cut 基线已刷新、run_build_check 通过（run_ea60e661 提交 74d10bc）；旧的「JSON faq 必须保留」教训不再适用 — why: strat-2026-12-17-239da277 要求的去重由平台刷新冻结基线后放行，QA 未再拒绝；下一轮不要再把 faq 数组恢复回去 (from run_ea60e661-8b7)
- 2026-12-17 · /shengdanjie-youlai 的页尾「常见问题」并入「关于圣诞老人的常见问题」只能在渲染层做（OriginGuidePage 把 content.faq 渲染进 shengdanlaoren 节内、删除裸 s-faq 节），content/shengdanjie-youlai.json 的 faq 数组必须原样保留 — why: frozen_copy_cut 以上一通过提交为基线数 content.faq，数组 4→0 必挂（run_1ec45758 实证）；渲染层合并不动 JSON，4 条问答全在页上，检查与页面都过 (from run_7213c196-1f8)
- 2026-12-15 · 首页 content/home.json 的正确形态是「并集」：copy-freeze.md "/" 页的措辞（heroText/ctas/faq/schema、date-answer/countdown/origin/customs/blessings-preview 各节）+ HEAD 上才有的三个小节 days-left「距离2026年圣诞节还有几天」/how-computed「怎么算的」/pinganye「距离平安夜还有几天」逐 — why: platform floor frozen_copy_cut 有两道测量：对 copy-freeze 的词覆盖（缺 181 词会挂）和对上一通过提交的小节移除（缺 days-left/how-computed/pinganye 会挂），只有并集同时满足；startup 树内改过的 content/*.json 是要保留的版本，git restore --source=HEAD 会扔掉它（本轮靠 git diff 头里的 blob bae055a 用 git cat-file 找回）。 (from run_078fdfbf-e3d)
- 2026-12-13 · The site-wide reading measure --measure is defined twice: the winning value is in the injected stylesheet components/native/recipe-styles.ts (loads after globals.css), mirrored in lib/site-config.json recipeCss; changing — why: design-floor:prose-measure repair: globals.css edit alone changed nothing; measuring on the served dist after fixing all three places moved median cpl 34.5/35/37/43.4 → 48.5/52.5/55.5/54 on the four flagged routes. (from run_0dcfe16b-539)
- 2026-12-06 · worker.mjs API POST routes must never fall through to the assets layer on a handler error, and the events/contact routes call ensureTables() (WeakSet-cached CREATE TABLE IF NOT EXISTS matching migrations/) before inserti — why: run_47bd70d1-4b1 tool-smoke blocked the build; fixed 2026-12-06 (worker.mjs), proven 202/201 on a fresh-persist wrangler dev with no migrations. (from run_a23e26ec-ec0)
- 2026-12-06 · 多年表格（2026–2030）的每一行来源必须指向真正显示该年份数值的页面：wannianrili.bmcx.com/shengdanjie__jieri/ 和 djs.bmcx.com 只显示当年（2026），不能引用未来年份。2027/2028/2029 引用香港天文台公曆農曆對照表 https://www.hko.gov.hk/tc/gts/time/calendar/text/files/T<年份>c.txt，该文件逐年列全年的 — why: QA launch blocker content:data-values-not-in-source：4/5 抽样行的来源页不显示所引年份，数值本身经独立核验是对的，只是引用错了页面。 (from run_47bd70d1-4b1-infra-qa)
- 2026-12-06 · checks/verify-live.mjs must catch every error and always print the VERIFY_LIVE report line before exiting: an uncaught await (goto timeout, launch failure) exits 1 with no line and reads as a failed run even when QA's ow — why: t20 verify_live FAILED with "script printed no VERIFY_LIVE report line" in both browsers while the platform script passed; hardening the script (try/catch around each control) cleared it. (from run_47bd70d1-4b1)
- 2026-12-06 · 图库照片入口不能写 license CC0 + source open-collection：校验要求 sourced license 必须配直接 HTTPS 图片 URL；无 URL 的图库抓取一律写 license/source ai-image-generated + fallback_query + .png 路径，构建时自动转图库搜索 — why: 本站三次 open-collection 条目全被 gate 拒，改通道后通过 (from run_ddf1c84a-a88)
