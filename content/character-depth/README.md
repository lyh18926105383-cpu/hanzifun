# Character depth drafts · 2026-11-26

Local/staging review copy for existing dictionary URLs. No new character routes, base teaching/audio decisions, publication dates or production approval are implied. Codex owns `codex.json`, renderer, integration and verification. Cursor owns only `cursor.json` plus its delivery note. Never write each other's files during parallel production.

Each file is UTF-8 JSON with `{ "schemaVersion":"hf-character-depth-v1", "entries":[...] }`. Each entry has exactly these keys:

```json
{
  "glyph":"字",
  "readingNumeric":"zi4",
  "words":[{"word":"汉字","pinyin":"Hànzì","meaning":"Chinese character","note":"One useful English explanation of context or a possible misunderstanding."}],
  "sentences":[{"sentence":"我在学汉字。","pinyin":"Wǒ zài xué Hànzì.","translation":"I am learning Chinese characters.","note":"Explain one specific use or contrast in this original teaching sentence."}],
  "sections":[{"heading":"A specific learning question","paragraphs":["Original English teaching prose."]}],
  "comparison":{"glyphs":["字","学"],"heading":"A useful contrast","explanation":"Compare a real difference without presenting a memory story as etymology."},
  "quiz":{"question":"A short answerable check","answer":"Answer and explain the choice."},
  "sources":[{"title":"Site dictionary sources and licenses","url":"/data-sources/","scope":"Readings and lexical senses; examples and explanations are original teaching material."}]
}
```

Exactly four distinct words and four distinct sentences per glyph. Every word/sentence includes its target glyph. All strings are plain text, no HTML/Markdown. Pinyin uses tone marks and aligns with the Hanzi; explain neutral tones, contextual tone changes or alternate readings when necessary. Use the page's normal teaching reading in all four sentences; do not accidentally mix readings. Examples are original, natural and varied, not claimed as corpus quotations. Four examples must differ in meaning/context, not just pronouns.

Each entry's English text (word notes, translations, section prose, comparison and quiz) should total **650–900 English words**; the existing character page adds other static material, giving roughly 800–1500 words overall. Usually 4–6 sections, two short paragraphs each, covering character-specific uses, word meaning beyond component glosses, a clearly labeled memory association, common errors and a practical exercise. Avoid reusable padding, repeated generic study advice, invented etymology, fake frequency/ranking or human-review claims. Do not repeat all four examples verbatim in the prose.

`comparison.glyphs`: one or two actual published characters only. The renderer reuses licensed existing glyph SVGs for a compact visual comparison; no new generated media is required. Do not link nonexistent pages or claim that the site has a dedicated deck, audio recording, PDF or activity that does not exist. Optional external sources must support the specific claim; `/data-sources/` points to the locked CC-CEDICT and stroke data. No need to import third-party definitions verbatim.

Codex will replace the existing Common Words and Context Sentences sections on just these 23 local pages, add distinct learning notes and the compact visual, preserve existing tools, and suppress the older long 说/先/来 note to avoid duplicates. Production HTML remains as previously accepted until Owner review and separate release authorization.
