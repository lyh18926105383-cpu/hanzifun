# HF-18｜最终迁移、授权发布与运行交接

> Latest (2026-11-27): `character-tools-release-2026-11-27` is deployed at 100% traffic and production verification passed. Rollback target is `b3115332-ba22-4e18-9337-7ddd92340bb4`. GitHub synchronization is pending repository contents write access. See PROGRESS record 77 and the [deployment receipt](../releases/character-tools-release-2026-11-27/deployment.json).

> Latest: Pinyin five routes and Shenzhen Blog deployed / PASS on 2026-11-18; source d43c9f1 pushed to origin/main. 214 tests, deterministic artifacts/rollback, production 390+27 HTTP, six pages/51 resources and browser journeys PASS. See PROGRESS record 71 and [receipt](../releases/pinyin-shenzhen-release-2026-11-17/deployment.json). Earlier local-only/pending states are historical.


> 最新发布：2026-11-16首页三项SEO修复已按Owner授权部署、git push及更新文档 / PASS；版本`450ea2bd-7d6d-448e-b58e-d6408010cd6d`，2026-11-16T00:21:12.192+08:00、100%流量。正式390+27及首页390/1440浏览器通过，源码3755ed7已push；见PROGRESS记录67及[回执](../releases/home-seo-release-2026-11-16/deployment.json)。

> 最新发布：主导航Stroke Order/Pinyin独立入口已随 `primary-nav-release-2026-11-13` 上线 / PASS；2026-11-13T23:50:58.631020+08:00，版本 `dc532d9e-5506-4415-a50a-a166e1e80f5f`，203/203与正式导航/HTTP复验通过，源码已push。见PROGRESS记录65及[本批回执](../releases/primary-nav-release-2026-11-13/deployment.json)。


> 最新发布：本轮相关范围已随 `stroke-topic-release-2026-11-13` 上线 Completed / PASS；版本 `8c0cb4c1-cf81-4b1e-9c42-7b96453072cc`，2026-11-13T20:48:31.109784+08:00，203/203及正式390+27项/浏览器通过，源码已push。见PROGRESS记录63及[本批回执](../releases/stroke-topic-release-2026-11-13/deployment.json)。


> 2026-11-11最新：十页SEO文案已部署 / PASS，源码44a2a95已推送origin/main，生产390项HTTP及桌面/手机20项通过；IndexNow接收10个变化网址，HTTP202（Key验证处理中）。见[发布回执](../releases/seo-copy-2026-11-11/deployment.json)。

> 2026-11-11增量：IndexNow根验证文件发布 / PASS；203/203测试、生产390项及Key额外HTTP200/字节匹配通过，版本`41f33bbd-23a0-4977-a1f6-76e7730ccec3`，100%流量；[发布回执](../releases/indexnow-key-2026-11-11/deployment.json)。本次未发送IndexNow网址通知。

> 2026-11-05最新：`pinyin-chart-release-2026-11-05` 已部署 / PASS。版本`fd7c4714-615c-4791-a8e0-4cf9fdf70c93`，2026-11-05 00:16 +08:00，100%流量。正式域名390项HTTP及Chrome旅程通过，旧版本`ae7f0dd3-a9a9-44ae-a77a-332922dac2a9`保留为回滚目标。见[部署回执](../releases/pinyin-chart-release-2026-11-05/deployment.json)。

> 2026-11-03：`character-flow-release-2026-11-03` 已部署Completed / PASS；201/201、390项正式域名检查及线上浏览器通过，版本`28fb0e8e-78ab-4b1b-baa8-956a3b550213`，2026-11-03T20:26:59.152147+08:00，100%流量。见[实际回执](../releases/character-flow-release-2026-11-03/deployment.json)。下方旧候选状态为历史。

> 2026-11-03：Owner已明确授权`character-flow-release-2026-11-03`上线、commit/push与任务/进度更新；本轮执行中，实际版本/发布时间及生产复检将在发布回执完成后更新。

状态：**两批SEO授权统一发布完成 / PASS（2026-11-02）**。releaseId=`seo-navigation-release-2026-11-02`；194/194测试、SEO、48项正式域名及浏览器复检通过，源码`a6c2688`已推送main；最终100%流量版本`65fd9f41-12b0-4132-9726-8a07afa1484f`。见[实际回执](../releases/seo-navigation-release-2026-11-02/deployment.json)。下方工作流与旧候选记录保留历史。

| 项目 | 内容 |
|---|---|
| 唯一 ID | HF-18 |
| 优先级 | P0 |
| 阶段 | 每次发布 |
| 硬依赖 | [HF-17](HF-17-release-gate.md) |
| 可并行关系 | 发布必须串行，禁止与修改线上同一路由/数据库的任务并行。 |
| SPEC 映射 | [REQ-11](../SPEC.md#req-11)、[REQ-19](../SPEC.md#req-19)、[REQ-20](../SPEC.md#req-20)、[REQ-21](../SPEC.md#req-21)、[REQ-22](../SPEC.md#req-22)、[REQ-23](../SPEC.md#req-23) |

## 目标

将已经验收的候选安全切换到生产，并验证旧入口、资源与学习记录仍可继续使用。

本包用于 Phase 1 的首次正式上线、Phase 2 的工具/内容/HSK 增量发布及 Phase 3 的账号/订阅发布，每次绑定独立 releaseId。Phase 1 只有实际部署和线上冒烟通过才算完成上线目标；不将 HF-09 候选通过视作已经上线。

## 前置材料

- HF-17 manifest/验收/回滚证据、生产现状只读核验、备份与主机规则。
- 用户对本次发布范围/窗口的明确授权；若已有会话证据可直接使用，不重复索要。

所有相对源码路径以项目根目录为基准；先读 [基线证据](../BASELINE.md)。如果前置交付缺失，先记录精确缺项，不能把未完成依赖视为已通过。后续实施可采用等价目录，但须在交付记录里更新映射。

## 涉及范围

- 生产 URL/资源/数据库兼容迁移、环境与索引切换、实际部署、上线检查/回滚、交接。

## 非目标

- 未获部署授权时只完成可审阅发布包和演练；不删除旧记录、不擅自切换域名/收费/营销。

## 明确交付物

- 逐条旧 URL→最终 URL/状态/query 映射及执行结果。
- 实际部署版本/时间（Asia/Singapore）、生产索引与 smoke 检查、备份位置和回滚说明。
- 24小时/7天/索引观察的人工交接清单；是否需用户另行启用监控明确列出。

## 实施步骤

1. 只读核对线上实际部署/URL/域名规范/资源/账号schema，与静态盘点差异写回 manifest；不假定主目录就是当前线上。
2. 准备并校验静态备份、旧键只读导入、同域 /zh/ 与旧 story query 兼容；仅本次启用数据库时准备其 expand/migrate 策略与备份，Phase 1/2 不等待账号后端。
3. 验证 /index.html→/zh/ 建议符合实际历史页面与主机规则；显式永久跳转、保留必要 query、无循环；资源 URL 继续可读。
4. 候选包/验收/窗口明确后检查授权；没有授权时交可审阅包并等待最终部署指令，不提前切换。
5. 执行获授权的最小发布步骤，启用成熟页面索引，保留 staging 保护；收费只在单独明确允许范围内启用。
6. 发布后立即验证首页/免费学习/账号（若启用）/中文八课/旧资源与 HTTP；失败按 runbook 回滚，留存新事件。
7. 交接 24 小时、7 天和后续索引观察；不把排好清单当成已完成观察，不自动建定时任务。

## 验收条件

- [ ] 获授权部署使用与 HF-17 相同的候选版本；未授权则明确“候选就绪，尚未发布”，不是任务 complete。
- [ ] 旧中文卡片、八课/lesson 参数、音视频路径和旧记录入口可用；迁移未覆盖/删除用户历史。
- [ ] 生产 indexable 清单与 sitemap/canonical/状态一致，原型全站 noindex/Disallow 未误带。
- [ ] Tier 2 和 Tier 1 的成熟页均开放索引；HSK 不因缺书面授权默认关闭；工具/文章/等级批次按当次清单上线。不以 Google 实际收录或 AI 引用作为可控制的部署完成条件。
- [ ] 发布检查证据与回滚路径可用，已约定后续观察负责人；未执行观察不会标通过。

## 验证方法

- 发布前后对同一 URL 清单发 HTTP 检查、浏览器核心 journey、资源 Range/缓存检查。
- 用测试账号/独立浏览器检查保存刷新、同步（若启用），不得用用户真实历史做破坏性清理。
- 审实际部署日志/版本和候选 hash；对生产 smoke 失败立即依既定回滚规则处置。

记录命令/结果、测试环境与日期、代码/数据版本、适用截图和尚未验证项。测试必须对准行为风险；旧测试和新验收分别记录，不扩大成无关施工。

## 决策与条件依赖

用户已把 Phase 1 正式上线列为开发目标；当前请求为修改规划，不立即执行生产动作。后续施工按实际会话授权与发布范围继续，已有明确部署授权不重复索取。若当时仅授权准备发布，先完成可审阅包/演练，再只询问真正缺少的部署信息或授权。

## 后续开发执行提示

可将下面整段直接作为后续开发对话的请求：

> 请执行 HanziFun 的 HF-18「最终迁移、授权发布与运行交接」。工作目录是 /Users/graceshi/Desktop/凌远汉/AI 项目/汉字饭hanzifun。先完整阅读 docs/hanzifun-rebuild/tasks/HF-18-migration-release.md、docs/hanzifun-rebuild/SPEC.md 的映射要求、docs/hanzifun-rebuild/TASKS.md、docs/hanzifun-rebuild/BASELINE.md，并核验当前 git status 与前置任务交付，不把本轮规划当作功能已经完成。目标是：将已经验收的候选安全切换到生产，并验证旧入口、资源与学习记录仍可继续使用。 只完成该工作包的范围、交付物和验收，在会话已有授权范围内执行本次生产发布，不顺带启动其他包，不覆盖用户未提交文件。原型和父树既有工作最初位于 /Users/graceshi/.codex/worktrees/ec5f/汉字饭hanzifun，若 HF-01 已保全则采用其记录的新基线；不能因为主目录原先没有规则就忽略故事流程。凡涉及故事新增/修改/生成/验收，先完整阅读 STORY_COURSE_PRODUCTION_WORKFLOW.md，再查目标故事板、lessons.js 与人工确认点。按任务文件验证并报告真实结果、文件链接、未完成项和后续依赖；缺少外部配置时完成不依赖它的本地工作，但不要伪造接通或验收证据。本任务核对现有发布授权，已有明确授权不重复索要；若当时仅授权准备发布，先完成可审阅包，再说明真正缺少的部署信息或授权。


## 2026-11-13 统一发布

Owner已授权本轮全部最近更新部署、git push及文档同步；候选冻结完成，正在执行实际发布，完成后补正式版本/生产验证。 见PROGRESS记录62和 `releases/stroke-topic-release-2026-11-13/`。


## 2026-11-13 实际上线交接

本任务相关增量已按Owner授权完成生产部署与Git同步，TASKS/PROGRESS已更新。当前范围和回滚入口以记录63及本批deployment.json为准；此前未部署描述保留为历史。


## 2026-11-13 主导航发布交接

原5cb3工作区导航补丁已精确导入main并实际部署，桌面/手机两个一级入口检查通过。源码/回执/TASKS/PROGRESS同步，最新证据与回滚目标以记录65及primary-nav-release回执为准。

## 2026-11-18 production handover

This scope is deployed and Git/documentation synchronized. Actual first publication is 18 November. Version, frozen checksum, production evidence and rollback are in the release receipt and PROGRESS record 71.
