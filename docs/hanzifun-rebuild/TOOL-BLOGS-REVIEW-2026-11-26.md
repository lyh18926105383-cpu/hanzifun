# 四篇工具博客 · 本地审阅包

日期：2026-11-27（Asia/Singapore）。工程验收完成，四篇均为 **draft / pending / published=null**，等待 Owner 审阅正文及图形。未 commit、push 或部署。

统一入口：[四篇博客审阅目录](http://127.0.0.1:4194/review-tool-blogs.html)。

| 页面 | 源正文英文词数 | 主关键词 |
|---|---:|---|
| [Year of the Goat 2027: Dates, Meaning, and Goat vs Sheep](http://127.0.0.1:4194/blog/year-of-the-goat-2027/) | 1188 | year of the goat |
| [Chinese Zodiac Elements: Wood, Fire, Earth, Metal, and Water](http://127.0.0.1:4194/blog/chinese-zodiac-elements/) | 1204 | chinese zodiac elements |
| [How to Find Your Chinese Zodiac Animal and Element](http://127.0.0.1:4194/blog/how-to-find-your-chinese-zodiac-element/) | 1121 | how to find your chinese zodiac element |
| [Chinese Name Meaning: How to Read the Characters in a Name](http://127.0.0.1:4194/blog/chinese-name-meaning/) | 1439 | chinese name meaning |

## 内容与转化

Codex完成查询方法、中文名字含义；实际Antigravity原生会话完成2027羊年、生肖五行及两张SVG。已回收修订，独立审读后由Codex作最终英文、来源归属及可访问性校对。四张原创SVG和相应PNG统一风格；有目录、参考资料、练习及原生FAQ。

每篇首屏／示例／文末各一处CTA。三个生肖篇导向现有zodiac-elements-calculator；名字篇导向现有chinese-name-generator。示例使用现有query逻辑和culturalResultHtml，去掉只读结果中的保存按钮。生肖结果明确为春节口径的年干五行，支持2000-02-05至2034-02-18；名字工具为30组教学组合探索，calm＋林实际返回林安／林休，不承诺英语音译或任意名字含义分析。

title、description、唯一H1、章节、canonical、PNG社交图片及BlogPosting已检查，草稿不伪造datePublished。四篇均noindex；production只保留准备中页面，不含正文／示例，也不进入公开列表、首页、feed、搜索数据与Sitemap。当前资料准备日期固定为2026-11-26，验收日期为2026-11-27；不把构建日期当发布日期。

## 实际验证

- 全量npm test：224/224；最终正文／CSS小修后另跑专项回归，结果见focused-tests.txt。
- local与production隔离构建各3677文件；SEO各427英文页、365核心页，errors=[]。生产412条Sitemap与基线逐字节相同。
- Chrome 158.0.8127.37 隔离headless profile：四篇×360/390/768/1440共16布局，无页面溢出；390/1440共8次WCAG2A/AA axe零违规。
- 12处CTA实际跳转、4次真实工具form复现、目录／答案／FAQ键盘操作、4篇禁JS阅读、博客搜索和审阅目录点击通过；pageErrors与外部请求均为空。生成9张截图，已查看羊年桌面、五行手机、名字桌面／示例手机、查询方法手机及两张修订信息图。
- 首轮axe发现正文链接缺下划线与表格无法键盘聚焦，已修复复验通过。浏览器脚本曾误匹配独立示例卡，改为实际提交结果容器后通过，未改工具结果。
- 保全：原六篇article对象及全部review decisions未变，四篇原published审批仍有效；release、adsense-revision、character-flow源码SHA不变。基线3663产物中3662逐字节不变，仅route-manifest登记新草稿路由；没有缺失文件。新增产物中character-depth-layout.v1.css来自原聊天并发字页工作，非博客施工，未写其源码。

不代表真人语言签收、声学听审、真机／跨浏览器验收或排名保证。Owner需审阅四篇英文、图形、信息准确度及CTA，内容实际变更会使待审批hash随之改变。

## 文件与接力

正文：content/editorial/tool-guides/；图形：public/site-assets/blog/tool-guides/；renderer：site/tool-guide-articles.mjs；样式：public/site-assets/tool-guides.v1.css。新增狭窄tool-guide schema分支、四draft注册与blog展示，不放宽普通文章审核。证据：[static](evidence/tool-blogs-2026-11-26/static.json)、[browser](evidence/tool-blogs-2026-11-26/browser.json)、[source review](evidence/tool-blogs-2026-11-26/source-review.json)、[preservation](evidence/tool-blogs-2026-11-26/preservation.json)、[tests](evidence/tool-blogs-2026-11-26/tests.txt)。

全部写入位于 /Users/graceshi/.codex/worktrees/cb8a/汉字饭hanzifun，既有未提交变更保留。4193字页预览未重建；4194博客服务输出 /private/tmp/hanzifun-toolblogs-preview，production候选 /private/tmp/hanzifun-toolblogs-production，基线 /private/tmp/hanzifun-toolblogs-before。

服务停止时，在cb8a工作树运行 `python3 -m http.server 4194 --bind 127.0.0.1 --directory /private/tmp/hanzifun-toolblogs-preview`。若重建local会删除临时目录页，请再运行scripts/verify-tool-blogs.mjs生成。下一步由Owner从统一入口审阅；按反馈修订，任何发布另需明确授权及真实内容hash批准，不沿用旧发布许可。
