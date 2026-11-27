# 23字页视觉修订 · 本地审阅

Owner 于11月26日确认方案；11月27日继续执行。范围：爱好人水火木山月日学说先来力安家女茶友大书钱天。仅本地审阅，尚未批准上线。

## 分工与实现

- Codex：逐条核对现有记忆故事，使用内置 image_gen 生成23幅水彩/墨线插图，检查对应关系；保存46个WebP（1024及480宽），合计3935734字节。内容图在 public/site-assets/character-memory/，语义与文件SHA/原故事SHA清单在 content/character-depth/visuals.json；加载器 site/character-memory.mjs 验证图片和故事一致。
- 真实Cursor：Character depth layout task，第一阶段Grok4.7HighFast，后续界面Auto（沿用）；独占版式模块/CSS及获追加授权的接线与验证。任务卡及交付见 collaboration/character-visual-2026-11-26/。不是内部子Agent代替Cursor。
- 可见H1和文档Title都使用“汉字 (拼音): 已审阅英文义”；记忆插图紧随原故事，学习说明按左右交替图文行，手机单栏。保留4词4句及原教学段落。

## 图片来源与复现

全部使用OpenAI内置image_gen；没有下载第三方素材或启动付费API。图片是记忆辅助，不是历史字源。IMAGE-PROMPTS.json保存原PNG位置、SHA、场景提示、alt与压缩大小；会话重启后16条提示按原场景规格恢复并已明确标记，不冒充逐字原调用日志。原PNG保留在Codex生成目录，网站使用工作树内WebP。scripts/prepare-character-memory.py仅转换/缩放/压缩，不进行语义修图。

## 待最终检查

完整构建、自动测试、静态保全与浏览器实际结果以本批evidence及下面后续记录为准，不能把准备的脚本视为已通过。

## 最终实际验收（2026-11-27）

- Codex独立重跑 npm test：225/225，原始输出保存 evidence/character-visual-2026-11-26/tests.txt。
- Cursor实际执行双模式构建与SEO：427页，local Sitemap0、production Sitemap412，errors=[]。页数包含并行博客任务新增的4个草稿准备路由，不能归因于本批新增字页。
- static.json：23页Title=可见H1=汉字/拼音/已审阅英文释义；插图紧接记忆段；所有原段落、4组词4例句、原比较/自测保留；321个非目标字典文件与本批前本地SHA相同（含5个栏目文件），23个生产字页与旧产物逐字节一致，生产HTML没有新图引用；旧教学数据、逐字签收、release和原字符模板保持。
- browser.json：92组布局、46次axe零违规；图文左右交替且文字列更宽，手机单栏，分节留白40–80px；23页禁JS/键盘测验，184发声按钮API调度，收藏刷新/笔顺/目录实际点击通过，pageErrors=[]。12张截图，Codex已查看爱手机、茶桌面及记忆图。不是新真人听审或生产复检。
- 已处理：旧SEO标题门禁与新Title/H1要求冲突；WebPage.name跟随实际documentTitle；浏览器行高浮点误差仅增加1e-9级容差；目录中文href选择器修正。首次预览服务断开已恢复，当前4193持久本机服务。
- Cursor完成代码与浏览器验证后，Codex接管交付文档并保留原始测试日志；未将AI摘要覆盖原测试输出。无Git提交、推送或部署。

## 审阅入口

http://127.0.0.1:4193/review-character-depth.html （全部23页）

http://127.0.0.1:4193/dictionary/爱/ （标题、故事图与图文布局示例）

下一步由Owner审阅；任何内容或发布的新范围仍先列计划确认。博客继续在独立聊天处理。
