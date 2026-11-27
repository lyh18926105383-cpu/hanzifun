# HF-08 · 23 character visual revision · Cursor delivery

Workspace: `/Users/graceshi/.codex/worktrees/cb8a/汉字饭hanzifun`. No commit, push, deploy, or shared `PROGRESS.md` / `TASKS.md` edit. Blog files untouched. Port 4194 untouched; 4193 left running.

## Phase 2 complete — wiring, SEO Title=H1, builds, static, browser

### Files Cursor wrote or updated

| File | Role |
| --- | --- |
| `site/character-depth-layout.mjs` | `depthStudyNotes` + `applyDepthPresentation`; memory `srcset`/`sizes` |
| `public/site-assets/character-depth-layout.v1.css` | Odd `.8fr/1.2fr`, even `1.2fr/.8fr`; phone single column |
| `site/character-depth.mjs` | `enrichDepthPage` → `depthStudyNotes` + `memoryVisual` + `applyDepthPresentation` |
| `site/seo.mjs` | Minimal: `WebPage.name` = `page.documentTitle ?? page.title` |
| `scripts/validate-seo-quality.mjs` | local/staging + 23 glyphs + real `hf-depth-visual` → title = H1 = `seo.h1`; else old keyword title; JSON-LD name must equal visible title |
| `tests/character-depth.test.mjs` | Scoped comparison images; H1/title/memory position; insertion locks |
| `tests/seo-quality.test.mjs` | Depth Title=H1 gate; production/unmarked/non-23 keep keyword title |
| `scripts/verify-character-visual.mjs` | Static preservation + review HTML |
| `scripts/verify-character-visual-browser.mjs` | Playwright Chrome checks |
| `docs/.../CURSOR-DELIVERY.md` | This note |
| `docs/hanzifun-rebuild/evidence/character-visual-2026-11-26/` | `static.json`, `browser.json`, `tests.txt`, 12 screenshots |

Codex-owned and not edited by Cursor: `content/character-depth/visuals.json`, `site/character-memory.mjs`, prompts, WebP assets (`loadMemoryVisuals().size === 23`, 46 files, 3935734 bytes).

### SEO rule (not a leftover)

- **local/staging** and path is one of the 23 depth glyphs and HTML has `hf-depth-visual`: `<title>` equals visible H1 equals `seo.h1` (reviewed pinyin + meaning). Class `hf-depth-page-title` required. Lead, description, canonical unchanged.
- **production**, other 316 dictionary pages, or missing marker: original `title === seo.title + ' · HanziFun'` and H1 === `seo.h1`.
- `structuredData` WebPage.name uses `documentTitle ?? title`, so the 23 preview pages have name = document title = H1. Old pages without `documentTitle` keep `page.title`.
- `validateJsonLd` again requires WebPage.name === visible title (no keyword-title exception).

### Checks actually run

- `npm test`: **225/225 pass**
- `HF_SITE_ENV=production` → `/private/tmp/hanzifun-character-visual-production`: exit 0; **23 production dictionary HTML byte-identical** to `/private/tmp/hanzifun-depth-production`
- `HF_SITE_ENV=local` → `/private/tmp/hanzifun-depth-preview`: exit 0; example `茶 (chá): tea` title === H1 === WebPage.name
- `node scripts/verify-character-visual.mjs`: exit 0; 23 pages; 321 unrelated local dictionary hashes preserved; validateBuild errors `[]` for local and production; 0 production HTML references to `/site-assets/character-memory/`; 46 memory files in both outputs; wrote `/private/tmp/hanzifun-depth-preview/review-character-depth.html`
- `node scripts/verify-character-visual-browser.mjs` against existing `http://127.0.0.1:4193`: exit 0; 92 layouts; 46 axe; 12 screenshots (爱/好/茶 × story/guide × 390/1440); no-JS, 184 speech dispatches, 力 save, 说 stroke, review → 茶; `pageErrors: []`

### Not claimed

Owner approval and production publication are not claimed. This batch stays on the local preview until Owner review.

## Codex接管后的最终验收（2026-11-27）

上述缺图片状态已解除。Cursor实际完成接线、SEO校验及严格JSON-LD标题一致、双构建、静态/浏览器验收；92布局/46axe/184发声调度/12截图通过，browser.json无failure或pageErrors。Codex独立225/225并保留原始tests.txt，查看成品截图后接管共享文档；未批准用摘要覆盖测试原日志。具体文件/修正/剩余Owner审阅见CHARACTER-VISUAL-REVIEW-2026-11-27.md。本批未部署。
