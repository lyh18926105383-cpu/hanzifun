// Presentation only. Codex wires this onto the 23 depth pages and supplies the memory image.
import {escapeHtml} from './dictionary-data.mjs';
import {publishedLink, sentenceMarkup} from './character-flow.mjs';
import {findCharacter, findReading} from './hsk-data.mjs';
import {characterReviewState} from './publication-review.mjs';

const STYLE_HREF = '/site-assets/character-depth-layout.v1.css';
const SECTION_KINDS = ['glyph', 'words', 'sentences', 'situations'];

function teachingOf(entry) {
  const glyph = entry?.glyph;
  const character = findCharacter(glyph);
  if (!character) throw Error('Depth character missing: ' + (glyph || '(none)'));
  const state = characterReviewState(character.characterId);
  const teaching = state?.teaching;
  if (!state?.accepted || !teaching?.meaning || !teaching.readingId) throw Error('Unaccepted depth teaching: ' + glyph);
  const reading = findReading(teaching.readingId);
  if (!reading?.pinyin?.marked) throw Error('Depth teaching reading missing: ' + glyph);
  return {character, pinyin: reading.pinyin.marked, meaning: teaching.meaning};
}

function documentTitleFor(entry, taught) {
  return `${entry.glyph} (${taught.pinyin}): ${taught.meaning}`;
}

function readableParagraphs(text) {
  const source = String(text);
  if (source.length < 320) return [source];
  const pieces = source.split(/(?<=[.!?])\s+(?=[A-Z])/);
  if (pieces.length < 2) return [source];
  const groups = [];
  let current = '';
  for (const piece of pieces) {
    const next = current ? `${current} ${piece}` : piece;
    if (current && next.length > 300) {
      groups.push(current);
      current = piece;
    } else current = next;
  }
  if (current) groups.push(current);
  return groups.join(' ') === source ? groups : [source];
}

function groupSections(sections) {
  if (!Array.isArray(sections) || sections.length < 4 || sections.length > 7) throw Error('Expected 4–7 depth sections');
  for (const section of sections) {
    if (typeof section?.heading !== 'string' || !section.heading.trim()) throw Error('Missing depth heading');
    if (!Array.isArray(section.paragraphs) || !section.paragraphs.length) throw Error('Missing depth paragraphs');
    for (const paragraph of section.paragraphs) {
      if (typeof paragraph !== 'string' || !paragraph.trim()) throw Error('Missing depth paragraph');
    }
  }
  if (sections.length === 4) return sections.map(section => [section]);
  if (sections.length === 5) return [[sections[0]], [sections[1]], [sections[2]], [sections[3], sections[4]]];
  if (sections.length === 6) return [[sections[0]], [sections[1]], [sections[2], sections[3]], [sections[4], sections[5]]];
  return [[sections[0]], [sections[1]], [sections[2], sections[3]], [sections[4], sections[5], sections[6]]];
}

function visualScore(kind, heading, index) {
  const text = heading.toLowerCase();
  if (kind === 'glyph') return index === 0 ? 10 : /why|mean|reading|recognize|start|begin|connect/.test(text) ? 4 : 0;
  if (kind === 'words') return /word|divide|job|label|expression|companion|interchange/.test(text) ? 9 : 2;
  if (kind === 'sentences') return /sentence|situation|context|example|prompt|task|activity|scene|check|sort/.test(text) ? 9 : 3;
  if (kind === 'situations') return /error|mistake|tone|repair|slip|careful|memory|shape|picture|drawing|aid|limit/.test(text) ? 9 : 1;
  return 0;
}

function assignKinds(rows) {
  const pairs = [];
  rows.forEach((group, index) => {
    const heading = group.map(section => section.heading).join(' ');
    for (const kind of SECTION_KINDS) pairs.push({index, kind, score: visualScore(kind, heading, index)});
  });
  pairs.sort((a, b) => b.score - a.score || a.index - b.index || SECTION_KINDS.indexOf(a.kind) - SECTION_KINDS.indexOf(b.kind));
  const assigned = new Array(rows.length);
  const usedKind = new Set();
  const usedRow = new Set();
  for (const pair of pairs) {
    if (usedKind.has(pair.kind) || usedRow.has(pair.index)) continue;
    assigned[pair.index] = pair.kind;
    usedKind.add(pair.kind);
    usedRow.add(pair.index);
  }
  if (assigned.some(kind => !kind)) throw Error('Depth visual assignment failed');
  return assigned;
}

function markedHanzi(text, glyph) {
  return [...text].map(char => {
    const html = /\p{Script=Han}/u.test(char) ? publishedLink(char) : escapeHtml(char);
    return char === glyph ? `<strong class="hf-depth-mark">${html}</strong>` : html;
  }).join('');
}

function glyphSrc(glyph) {
  const character = findCharacter(glyph);
  if (!character?.characterId || character.characterId.length < 6) throw Error('Missing glyph asset: ' + glyph);
  return `/site-assets/character-glyph/${character.characterId.slice(5)}.svg`;
}

function paragraphHtml(text) {
  return readableParagraphs(text).map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('');
}

function copyHtml(group, headingIndex) {
  return group.map(section => {
    const tag = headingIndex.n++ === 0 ? 'h2' : 'h3';
    return `<${tag}>${escapeHtml(section.heading)}</${tag}>${section.paragraphs.map(paragraphHtml).join('')}`;
  }).join('');
}

function asideHtml(kind, entry, taught) {
  if (kind === 'glyph') {
    return `<figure class="hf-depth-card hf-depth-card-glyph"><img src="${glyphSrc(entry.glyph)}" alt="${escapeHtml('Written form of ' + entry.glyph)}" width="160" height="160" loading="lazy"><figcaption><p class="hf-depth-kicker">Reading on this page</p><p class="hf-depth-hanzi"><span lang="zh-CN">${publishedLink(entry.glyph)}</span> <span lang="zh-Latn-pinyin">${escapeHtml(taught.pinyin)}</span></p><p>${escapeHtml(taught.meaning)}</p></figcaption></figure>`;
  }
  if (kind === 'words') {
    const items = entry.words.map(word => `<li><p class="hf-depth-hanzi" lang="zh-CN">${markedHanzi(word.word, entry.glyph)}</p><p lang="zh-Latn-pinyin">${escapeHtml(word.pinyin)}</p><p>${escapeHtml(word.meaning)}</p></li>`).join('');
    return `<figure class="hf-depth-card hf-depth-card-words"><figcaption class="hf-depth-kicker">Four words, target marked</figcaption><ul class="hf-depth-word-list">${items}</ul></figure>`;
  }
  const slice = kind === 'sentences' ? entry.sentences.slice(0, 2) : entry.sentences.slice(2, 4);
  const kicker = kind === 'sentences' ? 'Sentences from this page' : 'Further sentences from this page';
  const blocks = slice.map(sentence => {
    const markup = sentenceMarkup(sentence.sentence, sentence.pinyin, entry.glyph);
    return `<blockquote class="hf-depth-sentence"><p lang="zh-CN">${markup.zh}</p><p lang="zh-Latn-pinyin">${markup.py}</p><p>${escapeHtml(sentence.translation)}</p></blockquote>`;
  }).join('');
  return `<figure class="hf-depth-card hf-depth-card-${kind}"><figcaption class="hf-depth-kicker">${kicker}</figcaption>${blocks}</figure>`;
}

function comparisonHtml(entry, headingIndex) {
  const glyphs = entry.comparison?.glyphs;
  if (!Array.isArray(glyphs) || glyphs.length < 1 || glyphs.length > 2 || new Set(glyphs).size !== glyphs.length) throw Error('Depth comparison glyphs missing');
  if (typeof entry.comparison.heading !== 'string' || typeof entry.comparison.explanation !== 'string') throw Error('Depth comparison text missing');
  const figures = glyphs.map(glyph => `<figure class="hf-depth-compare"><img src="${glyphSrc(glyph)}" alt="${escapeHtml('Written form of ' + glyph)}" width="96" height="96" loading="lazy"><figcaption>${publishedLink(glyph)}</figcaption></figure>`).join('');
  const tag = headingIndex.n++ === 0 ? 'h2' : 'h3';
  return `<div class="hf-depth-row" data-depth-visual="comparison"><div class="hf-depth-copy"><${tag}>${escapeHtml(entry.comparison.heading)}</${tag}>${paragraphHtml(entry.comparison.explanation)}</div><div class="hf-depth-aside"><div data-depth-comparison>${figures}</div></div></div>`;
}

function sourceHtml(source) {
  if (!source || typeof source.title !== 'string' || typeof source.url !== 'string' || typeof source.scope !== 'string') throw Error('Depth source missing');
  if (source.url !== '/data-sources/' && !/^https:\/\/[^\s<>"']+$/.test(source.url)) throw Error('Invalid depth source URL');
  return `<li><a href="${escapeHtml(source.url)}">${escapeHtml(source.title)}</a> — ${escapeHtml(source.scope)}</li>`;
}

function requireRows(entry) {
  if (!Array.isArray(entry?.words) || entry.words.length !== 4) throw Error('Expected four depth words');
  if (!Array.isArray(entry.sentences) || entry.sentences.length !== 4) throw Error('Expected four depth sentences');
  for (const word of entry.words) {
    for (const field of ['word', 'pinyin', 'meaning']) if (typeof word?.[field] !== 'string' || !word[field].trim()) throw Error('Depth word is incomplete');
  }
  for (const sentence of entry.sentences) {
    for (const field of ['sentence', 'pinyin', 'translation']) if (typeof sentence?.[field] !== 'string' || !sentence[field].trim()) throw Error('Depth sentence is incomplete');
  }
  if (typeof entry.quiz?.question !== 'string' || typeof entry.quiz?.answer !== 'string') throw Error('Depth quiz missing');
  if (!Array.isArray(entry.sources) || !entry.sources.length) throw Error('Depth sources missing');
}

export function depthStudyNotes(entry, visual) {
  if (visual != null && (typeof visual !== 'object' || Array.isArray(visual))) throw Error('Depth study visual must be a record');
  requireRows(entry);
  const taught = teachingOf(entry);
  const groups = groupSections(entry.sections);
  const flat = groups.flat();
  if (flat.length !== entry.sections.length || flat.some((section, index) => section !== entry.sections[index])) throw Error('Depth section grouping dropped text');
  const kinds = assignKinds(groups);
  const headingIndex = {n: 0};
  const rows = groups.map((group, index) => `<div class="hf-depth-row" data-depth-visual="${kinds[index]}"><div class="hf-depth-copy">${copyHtml(group, headingIndex)}</div><div class="hf-depth-aside">${asideHtml(kinds[index], entry, taught)}</div></div>`).join('');
  const comparison = comparisonHtml(entry, headingIndex);
  const sources = `<h3 class="hf-depth-sources-title">Sources</h3><ul class="hf-depth-sources">${entry.sources.map(sourceHtml).join('')}</ul>`;
  const quiz = `<details class="hf-depth-quiz"><summary>${escapeHtml(entry.quiz.question)}</summary>${paragraphHtml(entry.quiz.answer)}</details>`;
  const note = '<p class="hf-depth-note">Examples and memory scenes are original teaching material, not corpus quotations or historical etymology. Example audio uses your device\'s Mandarin voice.</p>';
  const html = `<section class="hf-char-section content-prose hf-depth-guide" id="usage-guide">${rows}${comparison}${quiz}${note}${sources}</section>`;
  if (visual?.src && html.includes(String(visual.src))) throw Error('Study guide repeated the memory illustration');
  if ((html.match(/data-depth-comparison/g) || []).length !== 1) throw Error('Comparison art must stay in one place');
  return html;
}

function memoryFigure(visual, taught) {
  if (!visual || typeof visual !== 'object') throw Error('Depth memory visual missing');
  if (typeof visual.src !== 'string' || typeof visual.alt !== 'string' || !visual.alt.trim()) throw Error('Depth memory visual is incomplete');
  if (/[<>"']/.test(visual.src) || !/^\/site-assets\/character-memory\/[0-9a-fA-F]+\.webp$/.test(visual.src)) throw Error('Depth memory visual source is not a character-memory asset');
  if (/[<>]/.test(visual.alt)) throw Error('Depth memory alt is not plain text');
  if (visual.caption != null && (typeof visual.caption !== 'string' || /[<>]/.test(visual.caption))) throw Error('Depth memory caption is not plain text');
  if (!Number.isInteger(visual.width) || !Number.isInteger(visual.height) || visual.width < 1 || visual.height < 1) throw Error('Depth memory visual size missing');
  const hex = taught.character.characterId.slice(5);
  const expected = `/site-assets/character-memory/${hex}.webp`;
  if (visual.src.toLowerCase() !== expected.toLowerCase()) throw Error('Memory image does not match ' + taught.character.glyph + ': expected ' + expected);
  const srcset = `/site-assets/character-memory/${hex}-480.webp 480w, ${visual.src} ${visual.width}w`;
  if (visual.srcset !== srcset || /[<>"']/.test(visual.srcset)) throw Error('Depth memory srcset must list the 480w image and the full image');
  const caption = visual.caption?.trim() || 'A visual memory aid, not a historical origin.';
  return `<figure class="hf-depth-memory"><img src="${escapeHtml(visual.src)}" srcset="${escapeHtml(visual.srcset)}" sizes="(max-width: 760px) 92vw, 560px" alt="${escapeHtml(visual.alt)}" width="${visual.width}" height="${visual.height}" loading="lazy" decoding="async"><figcaption>${escapeHtml(caption)}</figcaption></figure>`;
}

function replaceH1(content, documentTitle) {
  const found = [...content.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
  if (found.length !== 1) throw Error('Expected one H1 on the depth page');
  return content.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, () => `<h1 class="hf-depth-page-title">${escapeHtml(documentTitle)}</h1>`);
}

function addVisualClass(content, label) {
  const roots = [...content.matchAll(/class="([^"]*\bhf-char-page\b[^"]*)"/g)];
  if (roots.length !== 1) throw Error('Depth page root missing or multiple: ' + label);
  return content.replace(/class="([^"]*\bhf-char-page\b[^"]*)"/, (match, cls) => {
    const names = cls.split(/\s+/).filter(Boolean);
    if (names.includes('hf-depth-visual')) return match;
    return `class="${names.join(' ')} hf-depth-visual"`;
  });
}

function insertMemory(content, figure, label) {
  const anatomies = [...content.matchAll(/<section class="hf-char-section" id="anatomy">[\s\S]*?<\/section>/g)];
  if (anatomies.length !== 1) throw Error('Anatomy section missing or multiple: ' + label);
  const anatomy = anatomies[0][0];
  const mnemonics = [...anatomy.matchAll(/<p class="hf-char-mnemonic">[\s\S]*?<\/p>/g)];
  const pageMnemonics = [...content.matchAll(/<p class="hf-char-mnemonic">/g)];
  if (mnemonics.length !== 1 || pageMnemonics.length !== 1) throw Error('Mnemonic insertion point missing or multiple: ' + label);
  const mnemonic = mnemonics[0][0];
  const memories = [...anatomy.matchAll(/<figure class="hf-depth-memory">/g)];
  if (memories.length > 1) throw Error('Multiple memory figures in anatomy: ' + label);
  let nextAnatomy;
  if (memories.length === 1) {
    if (!anatomy.includes(mnemonic + '<figure class="hf-depth-memory">')) throw Error('Memory figure is not immediately after the mnemonic: ' + label);
    nextAnatomy = anatomy.replace(/<figure class="hf-depth-memory">[\s\S]*?<\/figure>/, () => figure);
  } else nextAnatomy = anatomy.replace(mnemonic, () => mnemonic + figure);
  if (!nextAnatomy.includes(mnemonic + '<figure class="hf-depth-memory">')) throw Error('Memory figure was not inserted: ' + label);
  return content.replace(anatomy, () => nextAnatomy);
}

export function applyDepthPresentation(page, entry, visual) {
  if (!page || typeof page.content !== 'string') throw Error('Depth page content missing');
  const taught = teachingOf(entry);
  const documentTitle = documentTitleFor(entry, taught);
  const label = page.path || entry.glyph;
  let content = replaceH1(page.content, documentTitle);
  content = addVisualClass(content, label);
  content = insertMemory(content, memoryFigure(visual, taught), label);
  const head = page.head ?? '';
  if (typeof head !== 'string') throw Error('Depth page head is not a string');
  const link = `<link rel="stylesheet" href="${STYLE_HREF}">`;
  const nextHead = head.includes(STYLE_HREF) ? head : head ? `${head}\n${link}` : link;
  return {...page, title: documentTitle, documentTitle, head: nextHead, content};
}
