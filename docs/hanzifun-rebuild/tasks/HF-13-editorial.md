# HF-13｜正式 Blog、场景编辑与打印资源

> Latest (2026-11-27): Four approved tool-guide articles are live in release `character-tools-release-2026-11-27`; production passed 16 responsive layouts, 8 axe scans, 12 tool CTAs and four working tool-form demonstrations. See PROGRESS record 77 and the [deployment receipt](../releases/character-tools-release-2026-11-27/deployment.json). GitHub synchronization remains pending write access; the two verb-topic drafts and Kids expansion remain unpublished.

> Previous: Pinyin five routes and Shenzhen Blog deployed / PASS on 2026-11-18; source d43c9f1 pushed to origin/main. 214 tests, deterministic artifacts/rollback, production 390+27 HTTP, six pages/51 resources and browser journeys PASS. See PROGRESS record 71 and [receipt](../releases/pinyin-shenzhen-release-2026-11-17/deployment.json). Earlier local-only/pending states are historical.

> 最新本地增量（2026-11-17）：Owner按附件第4节要求的深圳英文Blog内页已完成，本地预览`http://127.0.0.1:4180/blog/shenzhen-city-name-chinese/`。两个静态汉字卡、两张有署名许可的本地真实照片、原生测验/FAQ、列表/搜索/RSS预览/首页推荐及SEO已完成；213/213、两模式构建/SEO、375/768/1440与两次axe通过。依Owner具体附件，此篇不强行绑定3个已发布字页/卡组、不虚构音频或笔顺，原三篇绑定和审批保留。当前draft且published=null，正式RSS/Sitemap待实际审批与发布，未commit/push/部署。见[本批验收](../SHENZHEN-BLOG-VERIFICATION-2026-11-17.md)、TASKS与PROGRESS记录69。

> 2026-11-01增量：Tools画廊/英文引导与Blog改版已一起上线，releaseId=`blog-tools-release-2026-11-01`。见[实际回执](../releases/blog-tools-release-2026-11-01/deployment.json)。下方先前本地状态保留历史。

状态：**本地Completed / PASS（2026-10-31）**：三篇正文经Owner本会话“没问题”批准并绑定独立hash；两组A4/Letter打印、学习联动、构建/SEO/174测试与浏览器通过。已纳入本地候选，实际生产发布另走HF-18。详见[验收记录](../HF-13-VERIFICATION.md)。返回 [任务总表](../TASKS.md) / [SPEC](../SPEC.md)。

| 项目 | 内容 |
|---|---|
| 唯一 ID | HF-13 |
| 优先级 | P1 |
| 阶段 | Phase 2 |
| 硬依赖 | [HF-09](HF-09-mvp-gate.md) |
| 可并行关系 | Phase 1 上线后可与 HF-12/14 分工；不依赖 HF-10/11，不修改故事课 lessons.js 或媒体。 |
| SPEC 映射 | [REQ-14](../SPEC.md#req-14)、[REQ-16](../SPEC.md#req-16)、[REQ-19](../SPEC.md#req-19)、[REQ-21](../SPEC.md#req-21) |

## 目标

将样例内容升级为有来源、审核和学习联动的公开内容，并交付可用打印卡。

## 前置材料

- 原型三篇样文/分类、文章 schema、字词/卡组接口、SEO 发布状态。
- 适用官方事实来源；若使用趋势选题需真实查询证据，尚未取得不作趋势宣称。

所有相对源码路径以项目根目录为基准；先读 [基线证据](../BASELINE.md)。如果前置交付缺失，先记录精确缺项，不能把未完成依赖视为已通过。后续实施可采用等价目录，但须在交付记录里更新映射。

## 涉及范围

- 文件式内容工作流、首批 3–5 篇正式文章、家庭/课堂两组打印卡、已有场景内容补充；静态发布和本机学习联动。

## 非目标

- 不批量生成低质量 SEO 页面、不自动定时抓趋势或向外发帖、不改故事课。

## 明确交付物

- content/ 的 draft/reviewed/published/archived schema 和发布校验。
- 首批至少三篇实质内容（文化/旅行商务/家庭各一篇），目标 3–5 篇；每篇有引用、真实作者/审核者、日期和字卡关联。先发布合格三篇，4–5 篇可继续补充。
- A4/Letter 两组可打印卡及屏幕说明；编辑检查清单。

## 实施步骤

1. 逐篇核对样文事实与文化解释，补实质内容、准确英译和来源，不虚构作者资历。
2. 设置发布日期/修改日期、slug/canonical/description/alt/相关字卡；发布日期不是构建时间。
3. 有真实 Trends 证据才使用趋势措辞；否则按常青主题写作并记录来源。
4. 制作家庭/课堂卡组，校对拼音、英义、汉字与许可归属；禁止无授权教材扫描。
5. 把通过审核的内容转为可索引，保持草稿/占位页 noindex；验证每篇能回字典、闪卡和本机收藏。使用静态构建，不把 CMS 后端、账号或数据库作为前置；各文章/打印批次经 HF-17/18 发布。

## 验收条件

- [x] 至少三篇、目标 3–5 篇正式文章有来源和审核，正文不把 mnemonic 当字源或伪造热点；未完成第 4–5 篇不阻塞前三篇发布。
- [x] 每篇至少关联 3 个字/词和一个有效卡组；相关链接不指向缺失或未公开私人内容。
- [x] A4 与 Letter 打印无截断、分页合理，文字清楚、归属完整。
- [x] 没有修改旧故事课程；文案中的能力承诺与实际发布阶段一致。
- [x] 无登录/云同步也能访问文章、打印和继续本机练习；发布后的文章有自身 canonical 和 sitemap 条目，未依赖 HF-11。

## 验证方法

- 内容 schema/链接/日期/元信息检查，人工中英内容审读。
- 浏览器打印预览核验两纸型并导出样张；逐篇文章到字页/练习的 E2E。
- 状态切换前后比较 sitemap/noindex，draft 不能泄漏进公开包。

记录命令/结果、测试环境与日期、代码/数据版本、适用截图和尚未验证项。测试必须对准行为风险；旧测试和新验收分别记录，不扩大成无关施工。

## 决策与条件依赖

Phase 2 主线，先交付并发布 3 篇，再补至 3–5 篇；本包完成仍需既定两组打印资源，但文章批次无需等打印包全部完成。HF-17/18 按每次实际范围验收发布。

## 后续开发执行提示

可将下面整段直接作为后续开发对话的请求：

> 请执行 HanziFun 的 HF-13「正式 Blog、场景编辑与打印资源」。工作目录是 /Users/graceshi/Desktop/凌远汉/AI 项目/汉字饭hanzifun。先完整阅读 docs/hanzifun-rebuild/tasks/HF-13-editorial.md、docs/hanzifun-rebuild/SPEC.md 的映射要求、docs/hanzifun-rebuild/TASKS.md、docs/hanzifun-rebuild/BASELINE.md，并核验当前 git status 与前置任务交付，不把本轮规划当作功能已经完成。目标是：将样例内容升级为有来源、审核和学习联动的公开内容，并交付可用打印卡。 只完成该工作包的范围、交付物和验收，不顺带启动其他包或生产部署，不覆盖用户未提交文件。原型和父树既有工作最初位于 /Users/graceshi/.codex/worktrees/ec5f/汉字饭hanzifun，若 HF-01 已保全则采用其记录的新基线；不能因为主目录原先没有规则就忽略故事流程。凡涉及故事新增/修改/生成/验收，先完整阅读 STORY_COURSE_PRODUCTION_WORKFLOW.md，再查目标故事板、lessons.js 与人工确认点。按任务文件验证并报告真实结果、文件链接、未完成项和后续依赖；缺少外部配置时完成不依赖它的本地工作，但不要伪造接通或验收证据。

## 2026-11-18 production handover

This scope is deployed and Git/documentation synchronized. Actual first publication is 18 November. Version, frozen checksum, production evidence and rollback are in the release receipt and PROGRESS record 71.


## 2026-11-27 四篇工具博客本地增量

四篇工具博客工程完成、Owner审阅pending，见[统一审阅包](../TOOL-BLOGS-REVIEW-2026-11-26.md)。真实Antigravity负责羊年／五行，Codex负责查询／名字及统一集成。全量224/224、最终专项19/19、隔离双构建SEO及生产保全、16布局8axe和真实工具CTA通过。四篇仍draft/pending/published=null；入口http://127.0.0.1:4194/review-tool-blogs.html，无Git或发布。此增量不改变上方历史已部署批次。
