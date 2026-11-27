# HF-13 tool-led blogs · Antigravity task

Owner approved this exact four-blog plan on 2026-11-26. This is authorized implementation, local review only. Do not ask Owner to approve the same plan again. Read AGENTS.md, PROGRESS.md, TASKS.md and tasks/HF-13-editorial.md; only relevant context, no blind repository scan. The main Codex agent owns integration and will update shared handover documents.

## Environment and single-writer boundary

Work in `/Users/graceshi/.codex/worktrees/cb8a/汉字饭hanzifun` (must verify exact path). Existing uncommitted files are intentional. Do not reset, commit, push, deploy, install packages or change credentials/model/permissions. Do not modify shared JSON, renderers, tests, CSS, PROGRESS/TASKS, story lessons or existing articles.

You exclusively create these FIVE files, no other files:

1. `content/editorial/tool-guides/year-of-the-goat-2027.html`
2. `content/editorial/tool-guides/chinese-zodiac-elements.html`
3. `public/site-assets/blog/tool-guides/goat-2027.svg`
4. `public/site-assets/blog/tool-guides/zodiac-elements.svg`
5. `docs/hanzifun-rebuild/collaboration/tool-blogs-2026-11-26/ANTIGRAVITY-DELIVERY.md`

Return actual files in that worktree, not only chat prose. If project opens a different directory, use the absolute allowed target paths. Report exact directory and selected model. Main Codex writes the other two articles in parallel.

## Shared article contract

English article HTML fragment only (no html/head/main/article/H1/script/style, no standalone metadata). Main renderer supplies title, hero, byline, sources, related links and footer. Use semantic sections with unique kebab-case ids, H2/H3, paragraphs, ul/ol, table with caption/thead/scope, native details FAQs. No inline event handlers. Use `.tg-table-wrap` around each table. Approx. 1100–1500 useful English words each, not padding. Target 6–8 substantial sections, 4–5 FAQs with specific answers, one short worked exercise. Optional visual secondary cards use `.tg-note`, `.tg-steps`, `.tg-compare`. At a natural point after explaining reader need put EXACTLY ONE `{{tool-preview}}` token (no surrounding figure/section). Codex replaces it with real tool-generated result preview + input description + clear tool CTA.

SEO: natural target keyword in first paragraph, meaningful H2 and relevant FAQs; varied related language. Do not repeat exact phrase to hit a percentage. Cite factual claims inline to real primary sources with HTTPS links. Keep cultural traditions distinct from evidence-based personality claims. Never promise luck, compatibility, accurate personality, fortune, future outcomes or guaranteed SEO ranking.

Visual: each SVG must be original informative vector art, 1200x900 viewBox, warm off-white/dark ink/rust/jade editorial style. Large readable labels, generous whitespace, meaningful `<title>` and `<desc>`. No external embeds/URLs, scripts or fonts. Include a memorable visual explanation, not just a title on a blank rectangle. Main renderer uses it as hero and card image; text diagrams must remain legible when reduced. Core information must also exist in HTML.

## Article 1 · Year of the Goat 2027

Title/H1 handled by Codex: `Year of the Goat 2027: Dates, Meaning, and Goat vs Sheep`.
Primary phrase `year of the goat`, secondary `2027 Chinese zodiac`, `Fire Goat`, `year of the sheep`, `goat vs sheep zodiac`.
Cover exact start/end of 2027 lunar goat year; 2027-02-05 still 丙午 Fire Horse, 2027-02-06 starts 丁未 Fire Goat, 2028-01-25 last day, 2028-01-26 Earth Monkey. These must be checked against HKO. Selected recent goat years 2003 Water/2015 Wood/2027 Fire; explain calendar-year labels are shortcuts and birthdays need exact boundaries. Distinguish 阳 yáng sun/positive and 羊 yáng sheep/goat (do not conflate). Explain 羊 yáng inclusive sheep/goat and 山羊 goat / 绵羊 sheep without asserting an exclusive historical zoological origin. Describe gentle/artistic associations only as cultural motifs, not facts about people. No lucky-number/color tables invented. Link actual `/dictionary/羊/` ONLY IF published (Codex will validate); no 马 dictionary link because no published 马 page. Can show 马 as plain text. Link sibling `/blog/chinese-zodiac-elements/` and `/blog/how-to-find-your-chinese-zodiac-element/` naturally.
Hero SVG: original sheep/goat motif + clear lunar boundary date diagram. Avoid tiny dense text.

## Article 2 · Chinese Zodiac Elements

Title/H1: `Chinese Zodiac Elements: Wood, Fire, Earth, Metal, and Water`.
Primary `chinese zodiac elements`, secondary `Chinese zodiac element chart`, `five elements`, `year-stem element`, `60-year cycle`.
Explain 五行 wǔxíng as five phases/processes often called elements in English. Include table 木 mù Wood / 火 huǒ Fire / 土 tǔ Earth / 金 jīn Metal / 水 shuǐ Water and year-stem pairings 甲乙 Wood, 丙丁 Fire, 戊己 Earth, 庚辛 Metal, 壬癸 Water. Distinguish generating cycle (Wood→Fire→Earth→Metal→Water→Wood) from controlling cycle if included. Explain 10 stems × 12 branches repeat as 60 valid yin/yang pairs, NOT 120 distinct combinations. Last-digit rule only after determining lunar year, do not apply it to a Jan/Feb birth's Gregorian year blindly. Year-stem element is not day master, full BaZi or nà yīn; this tool doesn't compute those. Example 2027-02-06 丁未 Fire Goat; repeat animal every12 and pair every60. Show boundaries as source-backed and method differences (Li Chun used in some astrological systems) without turning article into fortune advice. Natural links to sibling two zodiac blogs and actual tool `/tools/zodiac-elements-calculator/`. Link only published dictionary glyphs; verify individually, never invent 金/土/羊 availability.
Hero SVG: original five-phase diagram with correct generating-cycle arrows, large phase labels, clear legend.

## Authoritative starting sources

- HKO conversion hub: https://www.hko.gov.hk/en/gts/time/conversion.htm
- HKO actual text calendars (already referenced by existing tool): https://www.hko.gov.hk/tc/gts/time/calendar/text/files/T2027c.txt and T2028c.txt
- HKO source calendar/sexagenary documentation: follow actual links from hub; do not fabricate source URLs.
- Existing implementation `src/client/cultural-tools.mjs` (read-only) contains approved boundaries and actual tools. `site/pages/cultural-tools.mjs` exposes publishedCatalog(); avoid claiming missing dictionary pages exist.

Delivery note: list files, word counts, real external source URLs and what each supports, actual checks, any unresolved uncertainty, exact selected model/workdir. Do NOT mark Owner human approval, publish dates or status approved. Main Codex will inspect and integrate, then Owner reviews all four.
