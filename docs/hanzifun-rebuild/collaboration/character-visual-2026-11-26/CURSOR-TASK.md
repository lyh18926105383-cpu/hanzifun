# HF-08 · 23 character visual revision · Cursor task

Owner explicitly approved on 2026-11-26. Begin implementation now; no repeat plan gate. Codex is making 23 story illustrations in parallel. You own reusable layout/title, not lesson content or images. Exact workspace `/Users/graceshi/.codex/worktrees/cb8a/汉字饭hanzifun`. Preserve ALL dirty files, other blog work runs concurrently. Never commit/push/deploy or modify outside this boundary.

Read AGENTS.md, latest PROGRESS/TASKS, HF08 task, `site/character-depth.mjs`, `site/character-flow.mjs` (read only), `site/adsense-revision.mjs` and one existing depth JSON entry. Full story lesson workflow does not apply: these are single-character mnemonic stills, no story lessons/videos/audio.

## ONLY allowed write files

- `site/character-depth-layout.mjs` (NEW, reusable presentation helper)
- `public/site-assets/character-depth-layout.v1.css` (NEW, scoped stylesheet)
- `docs/hanzifun-rebuild/collaboration/character-visual-2026-11-26/CURSOR-DELIVERY.md`

Do not edit character-depth.mjs, lesson JSON, build/seo/reviews, tests, shared docs or assets. Codex owns wiring and QA. Return actual files in cb8a (even if Cursor currently opens another root).

## Fixed interface

Export `depthStudyNotes(entry, visual)` returning full `section#usage-guide` HTML to replace old studyNotes. Preserve all existing sections/paragraphs/comparison explanation/quiz/sources and `data-depth-comparison`. May split paragraphs into smaller readable units without dropping text/meaning. Quiz remains native details. Proper h2 then h3 hierarchy, sources separate subheading. Preserve comparison's two existing `/site-assets/character-glyph/{hex}.svg` images/links. Use escapeHtml and publishedLink; never trust raw source strings as HTML.

Export `applyDepthPresentation(page, entry, visual)` returning page object, NEVER mutating input.
- Get accepted teaching meaning/pinyin via `findCharacter`, `findReading`, `characterReviewState` (same APIs as character-depth). Set title AND documentTitle to exact `${glyph} (${pinyin}): ${teaching.meaning}`. Replace single H1 with same visible text, remove sr-only style, use `class="hf-depth-page-title"`. The build's documentTitle must prevent HanziFun suffix so title text equals H1 exactly. Keep Chinese glyph, pinyin, English meaning in both.
- Add `hf-depth-visual` class to existing `.hf-char-page` root (23 pages only; caller gates).
- Add stylesheet `<link rel="stylesheet" href="/site-assets/character-depth-layout.v1.css">` through page.head, dedupe.
- Insert a `figure.hf-depth-memory` IMMEDIATELY after the existing `p.hf-char-mnemonic`, inside anatomy section. Its image `visual.src`, `visual.alt`, `visual.width`, `visual.height`, loading lazy, decoding async. Caption should be succinct, e.g. 'A visual memory aid, not a historical origin.' All properties escaped. Fail clearly if mnemonic insertion point missing/multiple, no silent loss. Codex supplies real manifest image file; don't create fake image placeholders.
- Preserve all original sections/functions/save/pronunciation/stroke/sidebar.

`visual` interface: `{src:'/site-assets/character-memory/{hex}.webp',alt:'specific scene description',width:1024,height:1024,caption:'...optional...'}` (actual dimensions may differ, use given values). Codex passes manifest record. Do not read image manifest or generated assets yet (parallel).

## Layout and aesthetic

Owner complaints: h3 too crowded, walls of text. Design generous 40–56px between reading sections, h3 spacing/line-height, narrower paragraphs ~55–65ch, 1.75 body lineheight. Actual alternating image-left/text-right then image-right/text-left at desktop in `#usage-guide`. Build 4–5 semantically grouped rows from entry.sections, each visual relevant to the section: e.g. existing target glyph art + reading, typographic word card with target highlighted, sentence/context card, existing comparison art. At least 3 meaningful varied visuals; avoid repeating the same giant glyph or story image in every row. The new story illustration is already in anatomy below mnemonic; don't duplicate it on every row. You may create clear code-native diagrams/cards for lexical/context relationships but must not invent etymological decompositions or new examples. Use real source word/sentence/compared glyph data. Add captions/text so diagram content also accessible; no decorative clipart claiming a real scene. If moving comparison art into a row, preserve data-depth-comparison marker and its two actual img nodes (one location only).

Keep natural DOM reading order, CSS grid changes visual side only. At <=760px single-column, heading/text then visual or consistent sensible order; no fixed heights cropping prose, no horizontal scroll. Memory image restrained ~560px max at desktop, generous margin, subtle rounded frame, avoid stretching. Match existing cream/ink/rust/jade palette, no global selectors affecting blog/other339 pages. Keep 4words/4sentences original modules; give them spacing as needed through scoped selectors. Print should be readable and avoid huge blank gaps. No new client JS or dependencies.

## Self checks / delivery

Run syntax import on your standalone module; test it with sample entry/visual by Node if useful, do not invoke full shared build while Codex is integrating. Confirm exact write paths. Delivery list files, design decisions, actual checks, unresolved items. No fake human approval or production claim. Codex will wire functions, validate23 images/titles/layout/4+4, run regression/browser checks and final review.

## Second-stage scope authorized by Owner steering

Owner asked to delegate more coding/testing to Cursor to conserve Codex allowance. The actual follow-up was sent in the same native Cursor chat on November26 and resumed November27 after all23 images were ready. In addition to original3 files, Cursor owns site/character-depth.mjs, tests/character-depth.test.mjs, scripts/verify-character-visual.mjs, scripts/verify-character-visual-browser.mjs and evidence/character-visual-2026-11-26/. Codex retains images/manifest/memory loader, shared docs, and independent review. All inputs now ready; no new plan gate. Native UI currently Auto model, kept unchanged.
