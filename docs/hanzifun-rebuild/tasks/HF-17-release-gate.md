# HF-17｜按发布范围综合验收与回滚准备

> Latest (2026-11-27): `character-tools-release-2026-11-27` deployed to 100% traffic and passed production HTTP/browser verification; previous active version retained for rollback. GitHub push is pending integration write access. See PROGRESS record 77 and the [deployment receipt](../releases/character-tools-release-2026-11-27/deployment.json).

> Latest: Pinyin five routes and Shenzhen Blog deployed / PASS on 2026-11-18; source d43c9f1 pushed to origin/main. 214 tests, deterministic artifacts/rollback, production 390+27 HTTP, six pages/51 resources and browser journeys PASS. See PROGRESS record 71 and [receipt](../releases/pinyin-shenzhen-release-2026-11-17/deployment.json). Earlier local-only/pending states are historical.


> 最新发布：2026-11-16首页alt、Open Graph/Twitter Card与FAQPage已上线 / PASS；203/203、3609文件双构建/隔离回滚、本地390+27与生产前390、正式390+27及首页两次axe通过。版本`450ea2bd-7d6d-448e-b58e-d6408010cd6d`，见PROGRESS记录67及[回执](../releases/home-seo-release-2026-11-16/deployment.json)。

> 最新发布：主导航Stroke Order/Pinyin独立入口已随 `primary-nav-release-2026-11-13` 上线 / PASS；2026-11-13T23:50:58.631020+08:00，版本 `dc532d9e-5506-4415-a50a-a166e1e80f5f`，203/203与正式导航/HTTP复验通过，源码已push。见PROGRESS记录65及[本批回执](../releases/primary-nav-release-2026-11-13/deployment.json)。


> 最新发布：本轮相关范围已随 `stroke-topic-release-2026-11-13` 上线 Completed / PASS；版本 `8c0cb4c1-cf81-4b1e-9c42-7b96453072cc`，2026-11-13T20:48:31.109784+08:00，203/203及正式390+27项/浏览器通过，源码已push。见PROGRESS记录63及[本批回执](../releases/stroke-topic-release-2026-11-13/deployment.json)。


> 2026-11-11最新：十页SEO文案已部署 / PASS，源码44a2a95已推送origin/main，生产390项HTTP及桌面/手机20项通过；IndexNow接收10个变化网址，HTTP202（Key验证处理中）。见[发布回执](../releases/seo-copy-2026-11-11/deployment.json)。

> 2026-11-11增量：IndexNow根验证文件发布 / PASS；203/203测试、生产390项及Key额外HTTP200/字节匹配通过，版本`41f33bbd-23a0-4977-a1f6-76e7730ccec3`，100%流量；[发布回执](../releases/indexnow-key-2026-11-11/deployment.json)。本次未发送IndexNow网址通知。

> 2026-11-05最新：`pinyin-chart-release-2026-11-05` 已完成部署 / PASS。203/203测试、生产SEO及390项正式域名HTTP全通过，Chrome旅程及拼音打印/发音通过。版本`fd7c4714-615c-4791-a8e0-4cf9fdf70c93`，100%流量。见[部署回执](../releases/pinyin-chart-release-2026-11-05/deployment.json)。

> 2026-11-03：`character-flow-release-2026-11-03` 已部署Completed / PASS；201/201、390项正式域名检查及线上浏览器通过，版本`28fb0e8e-78ab-4b1b-baa8-956a3b550213`，2026-11-03T20:26:59.152147+08:00，100%流量。见[实际回执](../releases/character-flow-release-2026-11-03/deployment.json)。下方旧候选状态为历史。

> 2026-11-03：`character-flow-release-2026-11-03` HF-17预检PASS；201/201、SEO errors=[]/Sitemap404、Workers390项/发布前387项、冻结与隔离回滚恢复通过，Owner已授权实际发布。

状态：**两批SEO授权统一发布完成 / PASS（2026-11-02）**。releaseId=`seo-navigation-release-2026-11-02`；194/194测试、SEO、48项正式域名及浏览器复检通过，源码`a6c2688`已推送main；最终100%流量版本`65fd9f41-12b0-4132-9726-8a07afa1484f`。见[实际回执](../releases/seo-navigation-release-2026-11-02/deployment.json)。下方工作流与旧候选记录保留历史。

| 项目 | 内容 |
|---|---|
| 唯一 ID | HF-17 |
| 优先级 | P0 |
| 阶段 | 每次发布 |
| 硬依赖 | [HF-09](HF-09-mvp-gate.md) |
| 可并行关系 | 是本次候选版本收口关口；先冻结发布清单，再做最终验收，避免边改边验。 |
| SPEC 映射 | [REQ-19](../SPEC.md#req-19)、[REQ-20](../SPEC.md#req-20)、[REQ-21](../SPEC.md#req-21)、[REQ-22](../SPEC.md#req-22)、[REQ-23](../SPEC.md#req-23) |

## 目标

只对明确选定的发布范围做完整签收，形成最终部署前可审阅证据。

## 前置材料

- HF-09 的首发候选验收；增量发布复用已发布 core 基线，补齐所选工具/文章/HSK 批次证据；若含账号则须 HF-11 的账号验收，订阅另须 HF-16。
- 构建/数据版本、许可清单、旧 URL/存储映射、实际运营信息和部署候选环境。

所有相对源码路径以项目根目录为基准；先读 [基线证据](../BASELINE.md)。如果前置交付缺失，先记录精确缺项，不能把未完成依赖视为已通过。后续实施可采用等价目录，但须在交付记录里更新映射。

## 涉及范围

- release manifest、端到端/非功能/授权/迁移总验收、备份与回滚演练；不扩展产品功能。

## 非目标

- 不把所有 Phase 2 任务设为 Phase 1 首发必需；不自动部署、不自动创建监控或发送通知。

## 明确交付物

- docs/hanzifun-rebuild/releases/<version>/manifest.json：releaseId、phase、code/data/schema 版本、enabledFeatures、contentBatchIds、indexableRoutes、任务/批次状态、迁移步骤。
- 同目录 ACCEPTANCE.md、ROLLBACK.md、数据/资产备份与恢复演练记录。
- 已知风险清单、发布阻断/可延期项、推荐发布窗口与待授权动作。

## 实施步骤

1. 写 release manifest：Phase 1 core 必含 HF-01～09 并继续交 HF-18 上线；Phase 2 使用 culture 工具 ID、editorial 文章/打印批次、hsk-batch 版本/级别绑定具体验收；Phase 3 accounts 含 HF-10/11、billing 含 HF-16，教师组卡仅选入时要求 HF-15。首个批次通过不把整个未完成包标 complete。
2. 冻结代码与数据，验证未选择能力的 UI/路由诚实、索引关闭，不产生死链/假承诺。
3. 验当次受影响的关键旅程、旧中文八课/108位置、三种记录迁移、许可/HSK 限定使用范围、元信息/性能/可访问性；不对未改课程重复制作媒体。Tier 2/Tier 1 都可索引，视觉增强数量不是发布门槛。
4. 若含账号/支付，执行越权/断网/冲突/删除/备份恢复及支付签名等针对性检查。
5. 在隔离环境演练切换与 10 分钟静态回滚；只有启用账号数据库时才验其向后兼容与备份。Phase 1/2 静态发布不能被尚未建设的后端阻塞；保护新产生事件，不能靠清库恢复。
6. 将未解决的关键缺陷留为阻断，完成候选包和简明发布说明。

## 验收条件

- [ ] 清单中的每个 feature 都有对应通过的任务与版本证据；缺包不能以 UI 开关掩盖已售卖承诺。
- [ ] 核心路径、旧课/记录、鉴权、数据许可和索引无阻断；环境没有生产秘密泄漏。
- [ ] 恢复演练可重复，保留旧静态包和数据；回滚不清除新用户事件。
- [ ] 报告区分已测、未测和需用户授权的上线动作，不写“全部完成”掩盖未授权部署。
- [ ] 已完成工具/文章/HSK 等级能按批独立放行；Tier 2、HSK 范围记录与六 FAQ 符合 SPEC，不等待黄金版配额、HF-11 或未选中的扩展。

## 验证方法

- 运行本次 manifest 对应测试矩阵，读取报告而非仅看命令退出码。
- 真实等价托管环境中检查 HTTP 状态、query、canonical、缓存/音视频 Range；本地服务器结果不足以代替。
- 必要的故事回归先重读故事流程/故事板并完成适用人工确认；媒体不重生成。

记录命令/结果、测试环境与日期、代码/数据版本、适用截图和尚未验证项。测试必须对准行为风险；旧测试和新验收分别记录，不扩大成无关施工。

## 决策与条件依赖

硬依赖 HF-09；按 releaseId 重复执行。条件依赖：accounts→HF-11，culture:<工具>→HF-12 对应工具验收，editorial:<批次>→HF-13 对应内容验收，hsk-batch:<版本/级别>→HF-14 对应批次验收，hsk-full→HF-14 全量完成，teacher→HF-15，billing→HF-16。未选择范围不阻塞发布；Phase 1 发布属于主线必需，非等待全部扩展后的可选尾项。

## 后续开发执行提示

可将下面整段直接作为后续开发对话的请求：

> 请执行 HanziFun 的 HF-17「按发布范围综合验收与回滚准备」。工作目录是 /Users/graceshi/Desktop/凌远汉/AI 项目/汉字饭hanzifun。先完整阅读 docs/hanzifun-rebuild/tasks/HF-17-release-gate.md、docs/hanzifun-rebuild/SPEC.md 的映射要求、docs/hanzifun-rebuild/TASKS.md、docs/hanzifun-rebuild/BASELINE.md，并核验当前 git status 与前置任务交付，不把本轮规划当作功能已经完成。目标是：只对明确选定的发布范围做完整签收，形成最终部署前可审阅证据。 只完成该工作包的范围、交付物和验收，不顺带启动其他包或生产部署，不覆盖用户未提交文件。原型和父树既有工作最初位于 /Users/graceshi/.codex/worktrees/ec5f/汉字饭hanzifun，若 HF-01 已保全则采用其记录的新基线；不能因为主目录原先没有规则就忽略故事流程。凡涉及故事新增/修改/生成/验收，先完整阅读 STORY_COURSE_PRODUCTION_WORKFLOW.md，再查目标故事板、lessons.js 与人工确认点。按任务文件验证并报告真实结果、文件链接、未完成项和后续依赖；缺少外部配置时完成不依赖它的本地工作，但不要伪造接通或验收证据。


## 2026-11-13 统一发布

本轮最近更新候选PASS：合并远端Pinyin/SEO/IndexNow后203/203、3609文件、25档/10次axe、Workers390+27、线上前390、冻结及回滚通过。 见PROGRESS记录62和 `releases/stroke-topic-release-2026-11-13/`。


## 2026-11-13 实际上线交接

本任务相关增量已按Owner授权完成生产部署与Git同步，TASKS/PROGRESS已更新。当前范围和回滚入口以记录63及本批deployment.json为准；此前未部署描述保留为历史。


## 2026-11-13 主导航发布交接

原5cb3工作区导航补丁已精确导入main并实际部署，桌面/手机两个一级入口检查通过。源码/回执/TASKS/PROGRESS同步，最新证据与回滚目标以记录65及primary-nav-release回执为准。

## 2026-11-18 production handover

This scope is deployed and Git/documentation synchronized. Actual first publication is 18 November. Version, frozen checksum, production evidence and rollback are in the release receipt and PROGRESS record 71.
