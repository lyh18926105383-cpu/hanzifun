# Cursor delivery: ten character-depth drafts

Date: 2026-11-26. Written with the current model and existing account. No purchases, installs, commits, pushes, deploys, or story/video work.

## Files written

Only these two paths were created or edited:

- `/Users/graceshi/.codex/worktrees/cb8a/汉字饭hanzifun/content/character-depth/cursor.json`
- `/Users/graceshi/.codex/worktrees/cb8a/汉字饭hanzifun/docs/hanzifun-rebuild/collaboration/character-depth-2026-11-26/CURSOR-DELIVERY.md`

`codex.json`, renderers, tests, approval files, `TASKS.md`, `PROGRESS.md`, old character data, and AdSense drafts were not touched.

## What was delivered

UTF-8 JSON, `schemaVersion` `hf-character-depth-v1`, ten entries in this order:

力 li4, 安 an1, 家 jia1, 女 nv3, 茶 cha2, 友 you3, 大 da4, 书 shu1, 钱 qian2, 天 tian1.

Each entry has exactly four distinct words and four distinct original sentences. Every word and sentence contains its target glyph. Each entry has five sections of two paragraphs, one comparison, one quiz, and a `/data-sources/` source line. Strings are plain text.

Comparison glyphs, all already published: 力/大, 安/家, 家/安, 女/子, 茶/水, 友/人, 大/人, 书/学, 钱/元, 天/大.

## English word counts

The 650–900 band is English prose only. Chinese characters are removed before counting. Pinyin is not counted: tone-marked syllables, ü spellings, numeric readings such as nv3, and bare syllables used as pronunciation (jia, tian, qi, yuan, qian, lu). Ordinary English words are counted, including words that happen to look like syllables (she, long, sun). Hyphenated English forms count as one word.

`full` is the maintained English text: word meanings, word notes, translations, sentence notes, section headings, section paragraphs, comparison, and quiz. The repeated source line is not included.

`strict` is the narrower set: word notes, translations, section paragraphs, comparison, and quiz.

| Glyph | full | strict | In 650–900 |
| --- | ---: | ---: | --- |
| 力 | 817 | 702 | yes |
| 安 | 806 | 688 | yes |
| 家 | 827 | 691 | yes |
| 女 | 797 | 684 | yes |
| 茶 | 817 | 708 | yes |
| 友 | 796 | 695 | yes |
| 大 | 801 | 698 | yes |
| 书 | 840 | 715 | yes |
| 钱 | 834 | 721 | yes |
| 天 | 817 | 702 | yes |

JSON parse succeeded. Structural check: 10 glyphs, required keys, 4 unique words, 4 unique sentences, 5×2 sections, target glyph present in every word and sentence. A syllable splitter, after treating `ue` after j/q/x/y as one syllable, matched every sentence's Hanzi count to its pinyin syllables.

## Pinyin choices Codex should recheck

These follow the site's editorial teaching layer, not every CC-CEDICT numeric field:

- Lexical neutral tones that the teaching layer actually uses are marked: 力气 lìqi, 朋友 péngyou, 今天 jīntiān, 明天 míngtiān, 每天 měitiān. 朋友 stays neutral on 友. 女 keeps the numeric alias nv3.
- 大家 follows the locked entry `reading:word:5927-5bb6:da4-jia1` and is written dàjiā on both the 家 page and the 大 page. 家 is not neutral in that word. The 家 page's fourth sentence is 他离开家乡十年了，今年第一次回去。
- 天气 is tiānqì, with qì on fourth tone, matching the reviewed teaching sentence `Jīntiān tiānqì hěn hǎo.`
- 女儿 is nǚ’ér, with the syllable-break apostrophe and ér on second tone. The locked lexicon id is `reading:word:5973-513f:nv3-er2`. The neutral erhua 儿 is not applied to this word. The 女 page says that explicitly. Other neutral syllables, such as 子, 们, or 天 in 今天, are explained only where that word actually uses them.
- 一 and 不 changes are written the way editorial lessons write them: yí gè, yì jiā, yìqǐ, bú before a fourth tone.
- Third-tone sandhi inside 友好, 网友, and 只好 is explained in notes. The pinyin keeps citation tones, which is the site's usual practice except for the lexical neutral tones above.
- Example sentences stay on 大 dà and 女 nǚ. dài and rǔ are mentioned only as readings not to import.

## Remaining uncertainty

This file is local draft teaching prose. It does not claim a new human language review. Codex still needs to check pinyin policy, wording, rendering, browser behavior, and tests before the combined pages are reviewed. Memory lines are labeled as memory aids, not origins. No new audio, deck, or PDF is promised.

## Codex post-handover review

Cursor visibly completed the task and its targeted correction pass. Codex then took over the content file for independent language review. The final integrated copy corrects the contradictory neutral-tone claims for 天 in 今天/明天/每天, distinguishes the separate ér in 女儿 from rhotic -r in 花儿, uses the locked dictionary's common lìliang pronunciation, avoids treating an improving skill as something that 长大, and clarifies that 零钱 can include small notes as well as coins. Internal project/approval wording was removed from learner prose. These are Codex editorial corrections after delivery, not claims of human review. Final word counts and source hashes are in the combined verification report; the earlier Cursor counts above describe its own delivery metric.
