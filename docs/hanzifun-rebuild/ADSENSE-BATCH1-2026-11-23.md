# AdSense 整改第一批：本地审阅包

日期：2026-11-23（Asia/Singapore）。Owner 先要求“每次整改前，先告诉我你的计划，等我确认后再行动”，随后对本聊天的第一批计划回复“确认”。此授权涵盖本地实现与验收，不是新文案人工签收、Git 提交、推送或生产部署授权。后续每批先列计划再等确认。

## 当前结果与使用方法

本批完成四页扩写、两篇专题草稿、隐私披露补缺，以及自查和复检材料。新教学正文仅在 local/staging 显示；生产模式保留已签收的 Kids／三个字页正文，两篇新文章正文及发现入口继续关闭。隐私修订已进入生产候选但没有部署。**当前线上报告不能因本地完成而标为已修复。**

预览服务：`http://127.0.0.1:4193/`，只监听本机。若服务已停止：

```sh
HF_SITE_ENV=local HF_BUILD_OUTPUT_DIR=/private/tmp/hanzifun-adsense-local npm run build:site
python3 -m http.server 4193 --bind 127.0.0.1 --directory /private/tmp/hanzifun-adsense-local
```

| 预览路径 | 静态正文英文词 | 成品内容 |
| --- | ---: | --- |
| `/kids/` | 1056 | 家长指南、适龄调整、12 个可直接学习的字、四次短活动、两套游戏脚本、现有六卡打印入口、本地记录说明 |
| `/dictionary/说/` | 892 | 说的语境与搭配、记忆场景、4 个新例句与设备语音、说／讲／谈、常见偏误、自测 |
| `/dictionary/先/` | 962 | 动作先后、先／第一／先生、4 个例句、顺序练习及解释 |
| `/dictionary/来/` | 996 | 会话视点、来／去／回、非位移用法、4 个例句及场景自测 |
| `/blog/shuo-jiang-tan-chinese/` | 1045 | 说／讲／谈的具体搭配、听者结构、场景选择及答案解释 |
| `/blog/lai-qu-chinese-direction/` | 1046 | 视点图解活动、邀请／返回／进出、非位移义、3 个场景判断 |

计数由 `scripts/verify-adsense-batch.mjs` 计算：静态 `main` 中英文词，排除导航、按钮、脚本、样式、noscript 及标明为拼音的元素；包含折叠参考资料和答案文字。字页新教学块默认展开，不把内容藏在一个默认关闭的长折叠框中。两篇新文章的独立教学段落按空白分词约 864／876 词；表内按最终完整正文统一口径计算。并不拿页眉页脚凑字数。

阅读六页后，请审阅中文自然度、拼音、英文解释、记忆场景与学习活动。新记忆故事不是字源，新例句明确为原创教学句，不冒充语料库引文。12 个新增播放按钮复用设备普通话语音，未生成录音，不宣称逐条真人听审。新增内容没有改变现有逐字教学／音频签收。

## 政策核对：Blocker → High → Medium

**Blocker：**本报告没有提供明确违规证据，本轮也没有进行覆盖整个在线站点的法律／政策认证。申请人、所有权、广告配置与儿童处理等未核实条件仍需完成下方自查，不能写成全部通过。

**High：内容深度。**Google 强调原创、有用且充足的内容；所核对的官方资格和拒审说明并未指定“每页必须 800–1500 词”“至少 20–30 篇文章”“索引不得超过 200 页”。这些数字是本批的编辑目标或第三方建议，不是官方门槛。工具给出的“五到六成通过概率”没有可验证依据，不作为判断。见 [资格要求](https://support.google.com/adsense/answer/9724?hl=en)和[未获批准时的内容检查](https://support.google.com/adsense/answer/81904?hl=en)。

本地已发布构建共有 **339 个单字页**。按上述去除全站导航的统一口径，旧版中位数 230 英文词，229 页低于 250，336 页低于 800；计数方法不同，不能直接与工具抽样中位数 486 比较。逐页数据在 `evidence/adsense-batch1-2026-11-23/dictionary-inventory.json`。本批只加深其中三页，其余页不能一并宣布整改完成。下一批应先挑选有具体学习问题的字组，逐项做语境、搭配、易混字与练习，再给 Owner 计划确认。

不能把“HSK 1 的 150 词”直接当作“150 个单字”，也不能照搬“HSK 1–2 共 300 个字”的覆盖目标；现有清单区分 vocabulary 与 derived-character。暂不批量删页、合并或 noindex。noindex 是搜索索引指令，不是对 AdSense 的低价值内容免责，也不代替页面本身的价值改善。

**High：投放前的同意与儿童处理。**目前没有广告代码，也没有广告 CMP。若为 EEA／英国／瑞士用户投放个性化 Google 广告，需要 Google 认证并集成 TCF 的 CMP；非个性化广告仍可能使用储存，并不自动免除需要同意的处理。见 [CMP 要求](https://support.google.com/adsense/answer/13554116?hl=en)、[非个性化广告及 Cookie](https://support.google.com/adsense/answer/9007336?hl=en)。不是因为现在没有横幅就断言“审核必拒”，也不在没有广告时放置无法兑现的假同意弹窗。

接入候选步骤：Owner 选定后台账户及投放范围 → 在 AdSense 的 Privacy & messaging 检查 Google 的 European regulations message 或选认证第三方 CMP → 配置同意／管理／拒绝及重访撤回能力 → 测试首次访问、拒绝、同意、撤回、地区及网络请求 → 确认需同意的存储／处理在许可前没有发生 → 再开启对应广告。具体平台接入作为单独整改批次提交计划确认。Google 后台提供的流程见[添加网站](https://support.google.com/adsense/answer/12169212?hl=en)。

Kids 指南改为面向家长，不会自动改变故事播放器等页面的真实受众属性。投放前需按内容、视觉、目标受众、实际使用情况逐区域判断。若属于儿童定向，按 Google 支持的站点／广告请求级标记处理并核验禁用兴趣定向和再营销；不能仅写“面向家长”就视为不适用。当前整站仍无广告。见[年龄限制处理标记](https://support.google.com/adsense/answer/3248194?hl=en)。

**Medium：ads.txt。**官方明确为建议配置，并非强制申请门槛。现有 `site/adsense.mjs` 已支持生成，`scripts/build-site.js` 会在有效 ID 时输出根 `ads.txt`；`site/publisher.json` 中 `adsensePublisherId` 为空，所以不输出文件。没有填入虚假 ID 或占位文件。真实 ID 一旦从后台获得即可准备，不必等“获批后”才开始。见 [ads.txt 指南](https://support.google.com/adsense/answer/12171612?hl=en)。

后续具体动作：从后台本站的 ads.txt snippet 复制完整授权行 → 核对账户一致 → 将真实 `pub-` ID 填入 `site/publisher.json` → 本地构建比对后台原行 → Owner 确认发布 → 正式根地址 GET 200、纯文本非 HTML／非 404 → 后台重新检查。现有格式为 `google.com, 真实pub-ID, DIRECT, f08c47fec0942fa0`。这是说明，不能把“真实pub-ID”这几个字上传为成品。正确字符串由现有生成器写出。

**Medium：导航／进度／持续更新。**源码的一级导航已有分组，不等于工具看到的全部链接都是一级菜单；本批不重构导航。家长指南已补本机存储与清除风险。新增两篇文章已接入本地首页／博客／站内搜索；生产不显示未批准的更新。没有为了增加“活跃信号”引入评论、用户信息、数据库或账号。后续导航、首页翻卡静态示例等需先列单独计划确认。

## 已完成的隐私成品与页脚核对

`site/pages/trust.mjs` 将 Privacy 日期更新为 23 November 2026，补充：不请求精确定位；广告请求不能带个人标识；非个性化广告也可能需要同意；成人导向说明不能替代真实儿童受众判断。其他信任页日期保持原值。原有本地存储、托管日志、设备语音、Google Cookie 与退出选择披露保留。

本次新增的同意段落成品为：

> Non-personalized ads can still use cookies or similar storage for purposes such as frequency control and reporting. Choosing non-personalized ads does not by itself remove consent requirements. Before activating advertising, we will configure the relevant consent controls and apply the visitor's choice before any storage or processing that requires consent.

这段是按本站现状写的新文案，不是 Google 原文引文。完整成品在源码和本地 `/privacy/`，未来广告实际启用时仍须更新“尚未启用”的表述并落实控制。

共享页脚 `site/site.mjs` 已有以下真实链接，无需重复新增：

```html
<a href="/about/">About HanziFun</a>
<a href="/privacy/">Privacy Policy</a>
<a href="/terms/">Terms</a>
<a href="/contact/">Contact</a>
<a href="/data-sources/">Sources &amp; licenses</a>
```

未增加一个尚不能打开的“Privacy choices”链接。CMP 接入后应使用其实际提供的重访入口。

## 18 个 Unknown：逐条怎样确认

下表覆盖完整检查表中的 18 项（包括摘要列表漏掉的 ADS-PUB-09、ADS-PRIV-04、ADS-PRIV-06）。账号资料、身份和后台截图不需要放进公开仓库；只保留脱敏结论、日期和必要证据。

| ID | 站长操作与通过依据 | 本批能确认的范围 |
| --- | --- | --- |
| ADS-ELIG-01 | 自己核对申请／收款主体已满 18 岁；未成年时由父母或监护人用其自己的账户申请和收款。 | 身份与年龄未知；只由 Owner 确认。[资格说明](https://support.google.com/adsense/answer/9724?hl=en) |
| ADS-ELIG-02 | 检查曾使用的 Google 邮箱与旧 AdSense／YouTube 关联账户，确认发布商主体没有重复账户；已有账户则添加新站。 | 未访问账户，不能代签。参考[多账户规则](https://support.google.com/adsense/answer/9729?hl=en)。 |
| ADS-OWN-01 | 核对 `site/layouts/base.html` 和 `scripts/build-site.js` 可编辑；后续验证标签部署后用“查看源代码”检查其在实际 `<head>` 中。 | 本地有源码编辑及构建能力；生产权限未在本批实测。[所有权说明](https://support.google.com/adsense/answer/91205?hl=en) |
| ADS-OWN-02 | 登录域名注册商／DNS 管理控制台，核对站点归属、DNS 修改权、有效期和托管控制权；可用后台要求的验证方式完成验证。 | 本地源码不证明域名归属，待 Owner。 |
| ADS-SITE-01 | 在正确 AdSense 账户的 Sites 添加 `hanzifun.online`，完成 Verify 与 Request review；最终状态 Ready 才是该项通过。 | 尚未进入后台；“待审核”不能记为通过。[添加网站流程](https://support.google.com/adsense/answer/12169212?hl=en) |
| ADS-SITE-02 | 从该站后台选择实际提供的代码、ads.txt 或 meta 方式之一，部署后点击 Verify。不要把 DNS 的 Search Console 验证当作 AdSense 已审核。 | 构建支持根文件及 head；未注入账户信息。[三种验证方式](https://support.google.com/adsense/answer/12169212?hl=en) |
| ADS-PROG-01 | 自己和协作者确认不点自己的广告、不让亲友点支持、不刷展示；测试 UI 时用无广告环境，避免实际点击。 | 当前没有广告；未来需持续执行。[计划政策](https://support.google.com/adsense/answer/48182?hl=en) |
| ADS-PROG-04 | 逐项检查推广购买记录、引流合作、已有分析／托管统计中的来源；排除互点、PTC、自动刷量、垃圾邮件等。付费推广不一概违规，要检查真实来源和落地体验。 | 未访问流量后台，不能凭正常 HTTP 就通过。[流量来源要求](https://support.google.com/adsense/answer/48182?hl=en) |
| ADS-PROG-06 | 启用前列出允许投放的成熟内容页及排除页面；检查自动广告是否进入进度／搜索／404／空页／弹窗等位置，查看手机广告密度和误触。工具页不应仅因“是工具”而一律判违规，要评估实际内容与价值。 | 全站尚未接广告，待设计、配置与浏览器验收。 |
| ADS-PUB-09 | 比对付款主体、账户 publisher ID、验证代码和 ads.txt 行是否对应同一真实发布商；核对 Google 后台验证及授权状态。 | ID 为空；现有格式校验只能验结构，不能证明账户归属。 |
| ADS-PRIV-03 | 接广告后在浏览器 Network 检查请求、URL／referrer、数据层和自定义字段，不能把邮箱／电话等 PII 发给 Google 广告；用虚构测试值并检查收集链路。 | 当前无广告请求；已补披露，未接入后的运行验证仍待做。[隐私披露与数据规则](https://support.google.com/adsense/answer/1348695?hl=en) |
| ADS-PRIV-04 | 面向 EEA／英国／瑞士投放前，核对 CMP 认证和 TCF 配置；测试首次访问、拒绝、同意、重开和撤回，并检查需同意的存储／处理及广告请求。 | 尚无 CMP，也无广告；不能把隐私政策或非个性化选项当同意机制。[CMP 要求](https://support.google.com/adsense/answer/13554116?hl=en) |
| ADS-PRIV-05 | 检查代码及浏览器权限是否调用 geolocation／第三方定位 SDK；若收集精确位置，确认用途、披露和事前有效同意。 | 本轮源码搜索未发现定位 API 调用；不请求设备精确定位，现功能可记条件不适用；IP 托管日志不是“完全不处理位置线索”。 |
| ADS-PRIV-06 | 按真实页面／播放器受众判断儿童属性，并为未来广告配置支持的年龄处理；核验禁止兴趣定向和再营销。仅修改标题为“家长指南”不足以通过。 | 暂无广告；Kids 和故事受众待 Owner 定性。[年龄限制标记](https://support.google.com/adsense/answer/3248194?hl=en) |
| ADS-PRIV-07 | 核对广告代码来源、代理／Service Worker／第三方脚本，确认没有自定义 Google Cookie 篡改逻辑；正式接入后检查 Cookie 与域名。 | 在检查范围中未见广告代理或此类修改；无广告时条件不适用，后续复核。 |
| ADS-PRIV-08 | 检查受众列表、再营销配置和第三方数据是否来自健康、宗教、性取向等敏感信息；不用敏感学习行为推导广告受众。 | 本批未引入受众／再营销／分析；当前不适用，不代表今后配置自动通过。 |
| ADS-PRIV-09 | 若今后涉及美加房产、招聘、信贷等广告个性化，检查相关数据和定向配置，按适用政策限制。不要只以“站长没买广告”就跳过发布商可能涉及的数据处理。 | 当前教育站无此类定向配置，条件不适用。 |
| ADS-PRIV-10 | 开启个性化前，核实数据来源／使用权、Google／供应商 Cookie 与跨站兴趣广告披露、有效同意和退出／撤回入口；不要上传学习进度作为广告受众。 | 未来广告披露原本已存在，本批补充同意边界；尚无真实配置，待投放前核验。[必需披露](https://support.google.com/adsense/answer/1348695?hl=en) |

## 复检清单

### 本批本地审阅

- [x] 六页具有完整静态正文，统一口径均在 800–1500 英文词内。
- [x] 三字各四条新增例句有汉字／拼音／译文／语境，自测有答案；记忆故事与字源分开。
- [x] Kids 直接展示 12 字及两套游戏，打印入口真实可用，不冒称新增十二卡 PDF。
- [x] 新文章有原创解释、来源、真实字页内链；未为 讲／谈 虚构字典路由。
- [x] 未伪造新文案人工／听审批准或发布日期；四篇旧文章及逐字教学／音频决定保留。
- [x] 生产 Sitemap 与原 412 个 URL 逐字节一致；新文章正文／发现入口不进入生产，四页扩写不越过本地审阅。
- [x] 空 publisher ID 不生成 ads.txt，不加载广告脚本／假 CMP。
- [x] `npm test`：214/214；local／production 构建、SEO 与静态链接／字数／边界检查通过。
- [x] Chrome 157：七页×四档共 28 布局无横向溢出，手机／桌面共 14 次全页 axe 零违规；三字键盘答案、博客搜索实际点击、来字收藏刷新持久化、六卡打印调用、六页禁脚本阅读通过。12 个新例句按钮通过合成普通话 API 调度检查；不代表真人听审。5 张截图已生成，抽查手机／桌面正文排版可读，无重叠或截图残影。详见 `browser.json`。
- [ ] Owner 阅读六页并提出文案／视觉修订或签收；不把本条当作已确认。

### Owner 自查／之后获准发布时

- [ ] 完成上述 18 项的适用性与账户确认；保留脱敏记录。
- [ ] 查看所有 339 字页清单，确认下一批范围；批量 noindex／导航修改仍需另提计划。
- [ ] 明确给新稿人工结论，再按精确内容 hash 更新适用审核机制；不直接把 pending 改为 approved。
- [ ] 发布前逐项列出拟上线变更，等待 Owner；当前没有 Git／部署授权。
- [ ] 若获准部署，去除仅本地显示的保护必须限定这次签收的内容，校验 Sitemap／canonical／robots／404／链接／无 JS，再做正式域名 HTTP 与手机桌面验收。
- [ ] 若有真实 pub-ID，核对并发布 ads.txt，正式 GET 200 且字节与后台授权行一致。
- [ ] 若将投放，确认 CMP、地区行为、儿童属性与排除区、PII、受众数据和广告位；首次访问／拒绝／撤回实测。
- [ ] 已部署后再用原预检工具复检；对在线结果逐项核对，不能用本地证据替代。
- [ ] 最后由 Owner 在 AdSense Sites 触发审核并查看状态；不保证通过或通过率。

## 文件与接续

- `site/content/adsense/{kids,shuo,xian,lai}.html`：四页本地成品。
- `site/adsense-revision.mjs`：local/staging 限定接入；`scripts/build-site.js` 调用。
- `content/editorial/articles.json`：两篇 draft，review pending，published=null。
- `site/editorial-workflow.mjs`：在仍需有效逐字签收的前提下，允许文章引用已有 supplemental 字；未增加新字、卡片或新语音。
- `site/pages/blog.mjs`：两篇分类／本地列表可发现；原正式博客顺序保持。
- `site/pages/trust.mjs`：隐私补缺，其他信任页原日期保持。
- `data/editorial/review-decisions.json`：只更新 characterPagePresentation 构建依赖 hash 与 `adsenseMaintenance` 记录；339 个原逐字决定、音频决定及历史 Owner 视觉签收均未改写。
- `tests/{editorial-workflow,seo-quality,shenzhen-article}.test.mjs`：新增两草稿带来的计数与不依赖文章位置的夹具维护。
- `scripts/verify-adsense-batch{,-browser}.mjs`：本批可重跑检查；`evidence/adsense-batch1-2026-11-23/` 保存报告、逐页清单及截图。

验证命令：

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm test
HF_SITE_ENV=production HF_BUILD_OUTPUT_DIR=/private/tmp/hanzifun-adsense-production npm run build:site
HF_SITE_ENV=local HF_BUILD_OUTPUT_DIR=/private/tmp/hanzifun-adsense-local npm run build:site
node scripts/verify-adsense-batch.mjs
node scripts/verify-adsense-batch-browser.mjs
git diff --check
```

静态比较还需本次未修改源码的基线 `/private/tmp/hanzifun-adsense-before`；后续若目录被清理，应从本批父提交在隔离目录重建，不能用修改后的源码冒充基线。浏览器依赖路径可通过 `HF_PLAYWRIGHT_MODULE` 指定，预览地址用 `HF_ADSENSE_ORIGIN`。历史原始源测试缓存已从 Owner Desktop 原目录恢复至本工作树忽略目录 `.cache/hf07/HSK-2015.xlsx`、`.cache/hf02/cedict.gz`，没有改动源数据或提交缓存。

最终生产候选 3663 文件／423 英文页／365 核心／412 Sitemap／11 noindex；local 同为 3663 文件，423 英文页均 noindex。与父提交 `0d924ff` 构建相比，原 3661 文件零缺失、3658 不变；变化仅 Privacy HTML 与两项机器清单，新增两篇无正文准备页。Kids、三个字页、原博客列表／文章／RSS、媒体和数据均保持原生产字节。`preservation.json` 另验证四篇原文章、339 个逐字决定和其他音频／审核决定均不变。

验证过程中的修正：首轮 211/214，两个失败因工作树缺历史源缓存，另一个是深圳文章必须最后的夹具假设；恢复缓存并将夹具改为按 slug 定位后 214/214。浏览器首轮语音模拟将普通对象赋给原生 voice 属性，导致模拟调用失败；同时模拟 utterance 后通过。一次视口切换截图出现合成残影，改为每张截图独立导航、等待字体和两帧布局后重拍并查看。以上均未据此改写教学／音频源。最终 browser.json 无 pageErrors、无外部请求。本轮不是全浏览器／真机／声学听审或生产复检。

下一 Agent 先读本文件、TASKS、PROGRESS。本批下一步是 Owner 审阅六页；不要复用以前的部署授权，不重新制作故事，不引入账号／云同步／Billing。
