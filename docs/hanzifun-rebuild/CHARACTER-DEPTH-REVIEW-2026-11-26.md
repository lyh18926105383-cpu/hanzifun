# 23个单字页扩写：本地审阅与协作交付

日期：2026-11-26（Asia/Singapore）。状态：**Local Completed / PASS；待Owner审阅，未commit/push/部署。**

## 授权、范围和审阅入口

Owner要求再扩写10个常用字，重写说／先／来，每字三个以上不同组词及例句，审阅后再上线。随后明确允许使用Chrome中已打开的哥飞SEO Agent，另外筛选10字并交Cursor并行处理。本聊天开工时已明确两路合计23页：Codex负责原定13页，Cursor负责另10页，统一至少4组词／4例句，合并后交Owner审阅。沿用“每次整改先计划等确认”，此授权没有包含实际发布或Git操作。

统一目录：[23页本地审阅](http://127.0.0.1:4193/review-character-depth.html)。预览服务仅监听127.0.0.1，静态目录`/private/tmp/hanzifun-depth-preview`。目录页仅是验证脚本生成的本地审阅文件，不进入生产输出或Sitemap。每页链接打开现有完整字页，不是只看一段草稿。

- Codex：爱、好、人、水、火、木、山、月、日、学、说、先、来。
- Cursor初稿、Codex校准集成：力、安、家、女、茶、友、大、书、钱、天。
- 原组词／例句区域分别呈现4条，不再依赖“其他字的教学句刚好出现本字”凑数量。每条配拼音、英义／译文和针对性用法说明；共92个组词槽位与92个例句槽位，各页内部不重复，并非声称全站新增92个互不重复词头。
- 每页约996–1235英文词，含默认展开的专属学习说明、常见偏误、辨析和可展开答案。两个现有字形SVG构成小型对比图，复用原资产／许可，未新购素材或生成新音频。
- 新例句是原创教学句，不称语料库引文；记忆场景不是字源。例句发声使用原设备普通话机制，不能把程序调度测试当真人听审。

## 新增十字的搜索依据

按Owner指定，通过原已登录Chrome页面`seo.web.cafe/chat/`查询，不是重试此前余额为0的API。研究会话：[哥飞SEO Agent本轮记录](https://seo.web.cafe/chat/c/66d95124de9e4fe886527fdab501b5d7)。两次批量查询共38个词，页面显示累计使用18个赠送积分，当时剩409；没有充值或购买。本轮对外仅发送公开域名、词表与研究需求，没有私密文件。

口径：该Agent实际显示搜索量工具完成和结果表，标明Google Ads Keyword Planner、美国`us`／英语`en`、近12个月月均、逐月数据截至2026-10，数值取整。本代理未直接登录Google Ads，以下是通过该工具回传并核对的查询估计值；不冒称单字独占量、实时流量或排名保证。

| 选字 | 实际学习型查询 | 月均估计 | 解释边界 |
| --- | --- | ---: | --- |
| 力 | chinese character for strength | 1600 | symbol同义查询同样返回1600，可能共享近似词组估计，不相加，也不等于力页独占1600 |
| 安 | chinese character for peace | 480 | peace还可能指向和／平；symbol查询1900没有并入本数字，正文解释实际语境 |
| 家 | chinese character for home | 260 | home／family的对应语境 |
| 女 | chinese character for woman | 210 | 成人、亲属、学生等词境区别 |
| 茶 | chinese character for tea | 210 | 饮品、茶叶及完整词义 |
| 友 | chinese character for friend | 210 | 也可能搜索整个朋友，不能独占归入友 |
| 大 | chinese character for big | 170 | 大小、程度及非字面复合词 |
| 书 | chinese character for book | 170 | 书本、书包、图书、读书 |
| 钱 | chinese character for money | 170 | 钱与元、容器／花费／零钱／收入 |
| 天 | chinese character for heaven | 110 | sky另为90，未相加；常用词重心仍是日／天空／天气，不强套heaven |

没有选择马（该站无已发布字页，超出本次扩写现有页范围）；不把`shi`／`chi`同音查询480／390独占分给是／吃；`china`可能指整个中国，`rice`可能指米，不直接照Agent初步映射入选。它初次文字说“30词都有量”但子行实际是0，保存实际0而非那句概括；0也不证明无需求。其“344个dictionary地址”包含栏目，项目实际单字为339，不新增或删除字页。全38行与上述限制保存于`collaboration/character-depth-2026-11-26/SEARCH-EVIDENCE.json`。

## 逐页成品

计数来自最终静态`main`英文词token，排除导航／按钮／脚本／样式／noscript及标明为拼音的元素；含折叠参考与答案。数字与第三方全页词数不能混用。每页只有一个H1，原Title／Description／canonical保持。

| 字 | 英文词 | 组词 | 例句 | 对比SVG | 初稿／集成 |
| --- | ---: | ---: | ---: | ---: | --- |
| 爱 | 1041 | 4 | 4 | 2 | Codex |
| 好 | 1134 | 4 | 4 | 2 | Codex |
| 人 | 1021 | 4 | 4 | 2 | Codex |
| 水 | 1060 | 4 | 4 | 2 | Codex |
| 火 | 1031 | 4 | 4 | 2 | Codex |
| 木 | 1029 | 4 | 4 | 2 | Codex |
| 山 | 1010 | 4 | 4 | 2 | Codex |
| 月 | 996 | 4 | 4 | 2 | Codex |
| 日 | 1030 | 4 | 4 | 2 | Codex |
| 学 | 1005 | 4 | 4 | 2 | Codex |
| 说 | 1104 | 4 | 4 | 2 | Codex |
| 先 | 1174 | 4 | 4 | 2 | Codex |
| 来 | 1235 | 4 | 4 | 2 | Codex |
| 力 | 1041 | 4 | 4 | 2 | Cursor＋Codex复核 |
| 安 | 1063 | 4 | 4 | 2 | Cursor＋Codex复核 |
| 家 | 1113 | 4 | 4 | 2 | Cursor＋Codex复核 |
| 女 | 1130 | 4 | 4 | 2 | Cursor＋Codex复核 |
| 茶 | 1042 | 4 | 4 | 2 | Cursor＋Codex复核 |
| 友 | 1052 | 4 | 4 | 2 | Cursor＋Codex复核 |
| 大 | 1151 | 4 | 4 | 2 | Cursor＋Codex复核 |
| 书 | 1103 | 4 | 4 | 2 | Cursor＋Codex复核 |
| 钱 | 1068 | 4 | 4 | 2 | Cursor＋Codex复核 |
| 天 | 1076 | 4 | 4 | 2 | Cursor＋Codex复核 |

## 实际Cursor协作与独立复核

Cursor原生桌面中使用当前已有的Grok 4.7 High Fast，聊天名`Parallel writing task execution`；已实际发送并观察执行、文件交付与完成状态，不以“写好任务卡”冒充派发。允许写入只有本工作树`content/character-depth/cursor.json`及`collaboration/character-depth-2026-11-26/CURSOR-DELIVERY.md`。Cursor使用绝对路径，未写旧Desktop仓库。任务卡、接口、状态和交付单均保留。

Codex同时编写`codex.json`、独立渲染器、校验及集成，双方不同时改同一文件。Cursor先自行解析JSON／检查字数，Codex随后对照真实字库、逐字签收与锁定CC-CEDICT校准。先发回大家的dàjiā及家页句子修订；观察Cursor完成后才接管其文件。接管后主要修正：

- 天的今天／明天／每天说明改为与jīntiān／míngtiān／měitiān和词典一致，删除把它们一概称轻声的矛盾说明；句子自然度及答案同步修订。
- 女儿的ér与花儿的儿化-r分开，不把儿化说成另一个轻声音节；第三声不要求连读时每次做完整曲折。
- 力量常见词形为lìliang，回来词形为huílai；保留字的独立读音，只有词典见证允许的语境轻声可以通过。
- 不把抽象技能改善说成“技能长大”；零钱既可能含硬币也可能含小额纸币；移除面向学习者的nv3内部编码和审核流程术语。

92词槽位逐项做锁定字典词头／读音见证检查，记录于`lexical-review.json`。水杯作为自然的原创组合词呈现，没有假造字典独立词头；其余有实际词头见证。`reading-contexts.json`补回来在小型已发布词表中缺失的源见证，不改原归一化字典或人审决定。这里是AI编辑与工程校准，不是Owner新签字或逐条真人听审。

## 实际验证与保全

- `npm test`：**218/218 PASS**，含4项新回归：23页数量与完整上下文、生产／无关字页保全、缺译文／重复／错误读音／假字页／不安全来源拒绝，以及ü别名和词典语境轻声边界。
- local／production各3663构建文件，423英文页、365核心；SEO无错误。生产11个noindex、412条Sitemap。本轮生产3663文件逐个SHA与开工候选完全相同，零漂移；本地审阅目录另在验证后添加，不是生产文件。
- Chrome 158隔离profile：23页×360／390／768／1440共**92档无横向溢出**，390／1440共**46次全页axe零违规**；23个键盘自测、全部SVG实际加载通过。
- 23页禁JS仍有4组词／4例句及可打开的原生答案；184个词／句按钮的汉字调度经合成普通话API验证；未声称实际声学听审。收藏／刷新／收藏列表、说页笔顺展开、审阅目录实际导航均通过，pageErrors=[]。
- 7张截图已生成，实际查看目录及爱／说手机、茶桌面；图文可读、卡片不重叠。自动axe不替代真机／全浏览器或真人读屏测试。
- 原339逐字批准、其他人审／音频批准、文章／发布配置及原基础字页模板未改。本轮未改账号、云同步、Billing、课程／故事、广告代码或部署配置；第一批Kids和两篇专题预览HTML与旧验收SHA也逐字节一致。

新测试最初用原始HTML字符串匹配带撇号的note，因实体转义失败；改为检查解析后的实际文字后全218通过。此修正是测试口径，不是弱化产品验收。所有程序结果在`evidence/character-depth-2026-11-26/`，不拿历史214项结果冒充本轮。

## 文件与复跑入口

- 新增`content/character-depth/{README.md,codex.json,cursor.json,reading-contexts.json}`：受限草稿输入及词音见证。
- 新增`site/character-depth.mjs`，修改`site/adsense-revision.mjs`：仅在local/staging定向替换23页两个原模块及学习说明，生产保护不变。旧说／先／来HTML保留作历史，新稿优先而不叠加。
- 新增`tests/character-depth.test.mjs`及`scripts/verify-character-depth{,-browser}.mjs`。
- 新增本报告、协作目录、证据目录，更新TASKS／PROGRESS／HF08。
- 未更改原`site/character-flow.mjs`、`scripts/build-site.js`、`data/editorial/review-decisions.json`、`content/editorial/articles.json`、`site/release.json`相对本批开工的字节。它们在git status里的既有修改属于第一批，不能丢弃或误称本轮新增。

```sh
npm test
HF_SITE_ENV=local HF_BUILD_OUTPUT_DIR=/private/tmp/hanzifun-depth-preview npm run build:site
HF_SITE_ENV=production HF_BUILD_OUTPUT_DIR=/private/tmp/hanzifun-depth-production npm run build:site
node scripts/verify-character-depth.mjs
python3 -m http.server 4193 --bind 127.0.0.1 --directory /private/tmp/hanzifun-depth-preview
node scripts/verify-character-depth-browser.mjs
git diff --check
```

静态保全检查依赖开工时冻结的`/private/tmp/hf-depth-production-before-final.json`。若临时文件被清理，需先按协作BASELINE和原候选重建正确比较基线，不能把改后构建自称改前。浏览器脚本的运行库可由`HF_PLAYWRIGHT_MODULE`配置。预览服务停后按上述命令重开。

## Owner审阅与下一步

- [x] 23页完整初稿与合并复核、本地测试、证据及交接完成。
- [ ] Owner从统一目录逐页审阅语言、组词／例句与图文布局，提出具体批注或确认。
- [ ] 如需修改，先给出这批修订计划等确认；如Owner同意发布，先列出实际发布清单和步骤再执行其授权。
- [ ] 发布时必须绑定实际签收的内容hash并限定放行对应页。不要直接删掉整个production保护，否则会把其他未签收的Kids／文章草稿一并放出；两篇专题文章仍走既有人工review／固定日期／release流程。
- [ ] 正式发布后才复检线上HTTP、实际正文、索引／Sitemap和浏览器。当前未向Google提交或请求AdSense审核，也未承诺排名／收益／过审。

下一Agent先读本文件、TASKS、PROGRESS及collaboration状态。下一精确切入点是Owner审阅本轮23页，不复用11月18日部署授权。第一批18项Unknown和广告配置后续仍见`ADSENSE-BATCH1-2026-11-23.md`，本轮不代表这些账户／投放条件自动通过。
