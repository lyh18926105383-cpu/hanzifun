import fs from 'node:fs';
import {escapeHtml as e} from './dictionary-data.mjs';
import {findCharacter,findReading,lexicon} from './hsk-data.mjs';
import {characterReviewState} from './publication-review.mjs';
import {alignSentence,sentenceMarkup,publishedLink} from './character-flow.mjs';
import {pronunciationButton as listen} from './pronunciation.mjs';
import {depthStudyNotes,applyDepthPresentation} from './character-depth-layout.mjs';
import {memoryVisual} from './character-memory.mjs';

export const depthAssignments={codex:[...'爱好人水火木山月日学说先来'],cursor:[...'力安家女茶友大书钱天']};
const english=s=>(s.match(/\b[A-Za-z]+(?:['’-][A-Za-z]+)*\b/g)||[]).length;
export const depthWordCount=entry=>english([
 ...entry.words.flatMap(w=>[w.meaning,w.note]),...entry.sentences.flatMap(s=>[s.translation,s.note]),
 ...entry.sections.flatMap(s=>[s.heading,...s.paragraphs]),entry.comparison.heading,entry.comparison.explanation,entry.quiz.question,entry.quiz.answer
].join(' '));
function requireText(value,label){if(typeof value!=='string'||!value.trim()||/[<>]/.test(value))throw Error('Invalid depth text: '+label);}
const numericKey=value=>value.replaceAll('u:','ü').replaceAll('v','ü');
const extraContexts=JSON.parse(fs.readFileSync(new URL('../content/character-depth/reading-contexts.json',import.meta.url),'utf8')).entries;
function attestedNeutral(glyph,syllable,hanzi,index,reading){
 if(syllable!==reading.pinyin.plain)return false;
 const extra=extraContexts.some(word=>{const chars=[...word.word],syllables=word.numeric.split(' ');return chars.some((g,i)=>g===glyph&&syllables[i].endsWith('5')&&hanzi.slice(index-i,index-i+chars.length).join('')===word.word);});
 return extra||lexicon.words.some(word=>{
  const chars=[...word.glyph];if(!chars.includes(glyph))return false;
  return word.readingIds.some(id=>{const syllables=findReading(id)?.pinyin.syllables;if(syllables?.length!==chars.length)return false;return chars.some((g,i)=>g===glyph&&syllables[i].endsWith('5')&&hanzi.slice(index-i,index-i+chars.length).join('')===word.glyph);});
 });
}
export function validateDepthEntry(entry){
 const c=findCharacter(entry.glyph);if(!c||!characterReviewState(c.characterId).accepted)throw Error('Unpublished depth character '+entry.glyph);
 const teaching=characterReviewState(c.characterId).teaching,r=findReading(teaching.readingId);
 if(typeof entry.readingNumeric!=='string'||numericKey(entry.readingNumeric)!==numericKey(r.pinyin.numeric))throw Error('Depth teaching reading mismatch '+entry.glyph);
 for(const [name,key] of [['words','word'],['sentences','sentence']]){
  const rows=entry[name];if(!Array.isArray(rows)||rows.length!==4||new Set(rows.map(row=>row[key]?.normalize('NFC').trim())).size!==4)throw Error('Four distinct '+name+' required: '+entry.glyph);
  for(const row of rows){for(const field of [key,'pinyin',name==='words'?'meaning':'translation','note'])requireText(row[field],entry.glyph+' '+name+' '+field);if(!row[key].includes(entry.glyph))throw Error('Missing target glyph in '+name+': '+entry.glyph);alignSentence(row[key],row.pinyin);}
 }
 for(const sentence of entry.sentences){const hanzi=[...sentence.sentence].filter(g=>/\p{Script=Han}/u.test(g));const target=alignSentence(sentence.sentence,sentence.pinyin).filter(t=>t.glyph===entry.glyph);if(target.some(t=>t.text.toLowerCase()!==r.pinyin.marked.toLowerCase()&&!attestedNeutral(entry.glyph,t.text.toLowerCase(),hanzi,t.index,r)))throw Error('Mixed teaching reading in sentence '+entry.glyph+': '+sentence.sentence);}
 if(!Array.isArray(entry.sections)||entry.sections.length<4||entry.sections.length>7)throw Error('Expected 4–7 depth sections '+entry.glyph);
 for(const section of entry.sections){requireText(section.heading,'heading');if(!section.paragraphs?.length)throw Error('Missing depth paragraphs');for(const p of section.paragraphs)requireText(p,'paragraph');}
 requireText(entry.comparison.heading,'comparison heading');requireText(entry.comparison.explanation,'comparison');
 if(!Array.isArray(entry.comparison.glyphs)||entry.comparison.glyphs.length<1||entry.comparison.glyphs.length>2||new Set(entry.comparison.glyphs).size!==entry.comparison.glyphs.length)throw Error('Expected one or two distinct comparison glyphs');
 for(const glyph of entry.comparison.glyphs){const c=findCharacter(glyph);if(!c||!characterReviewState(c.characterId).accepted)throw Error('Unpublished comparison glyph '+glyph);}
 requireText(entry.quiz.question,'quiz');requireText(entry.quiz.answer,'answer');
 if(!entry.sources?.length)throw Error('Missing depth sources');for(const source of entry.sources){for(const field of ['title','url','scope'])requireText(source[field],'source '+field);if(source.url!=='/data-sources/'&&!/^https:\/\//.test(source.url))throw Error('Invalid depth source URL');}
 const count=depthWordCount(entry);if(count<650||count>1000)throw Error(entry.glyph+' depth English words: '+count+'; expected 650–1000');
 return {glyph:entry.glyph,englishWords:count,words:4,sentences:4};
}
export function loadDepthEntries(){
 const entries=new Map();
 for(const [owner,expected] of Object.entries(depthAssignments)){
  const file=new URL('../content/character-depth/'+owner+'.json',import.meta.url);if(!fs.existsSync(file))continue;
  const data=JSON.parse(fs.readFileSync(file,'utf8'));
  if(data.schemaVersion!=='hf-character-depth-v1'||!Array.isArray(data.entries)||data.entries.length!==expected.length||new Set(data.entries.map(e=>e.glyph)).size!==expected.length||data.entries.some(e=>!expected.includes(e.glyph)))throw Error('Incorrect depth assignment '+owner);
  for(const entry of data.entries){validateDepthEntry(entry);if(entries.has(entry.glyph))throw Error('Overlapping depth assignments '+entry.glyph);entries.set(entry.glyph,entry);}
 }
 return entries;
}
let cached;
export function depthEntry(glyph){cached??=loadDepthEntries();return cached.get(glyph);}
function wordSection(entry){return `<section class="hf-char-section" id="examples"><h2 class="hf-char-section-title">COMMON WORDS <span lang="zh-CN">(组词)</span></h2><div class="hf-char-word-grid">${entry.words.map(w=>`<article class="hf-char-word"><div class="hf-char-word-hanzi">${[...w.word].map(publishedLink).join('')}</div><p class="hf-char-word-pinyin" lang="zh-Latn-pinyin">${e(w.pinyin)}</p><p class="hf-char-word-meaning">${e(w.meaning)}</p><p>${e(w.note)}</p>${listen(w.word,{label:'Listen to word'})}</article>`).join('')}</div></section>`;}
function sentenceSection(entry){return `<section class="hf-char-section" id="sentences"><h2 class="hf-char-section-title">CONTEXT SENTENCES <span lang="zh-CN">(实战例句)</span></h2><div class="hf-char-sentences">${entry.sentences.map(s=>{const markup=sentenceMarkup(s.sentence,s.pinyin,entry.glyph);return `<article class="hf-char-sentence"><div><p class="hf-char-sentence-hanzi" lang="zh-CN">${markup.zh}</p><p class="hf-char-sentence-pinyin" lang="zh-Latn-pinyin">${markup.py}</p><p class="hf-char-sentence-translation">${e(s.translation)}</p><p>${e(s.note)}</p></div>${listen(s.sentence,{label:'Play sentence'})}</article>`;}).join('')}</div></section>`;}
function presentedNotes(entry){
 const visual=memoryVisual(entry.glyph);
 if(!visual?.src||!visual.srcset)throw Error('Missing memory illustration: '+entry.glyph);
 return {visual,html:depthStudyNotes(entry,visual)};
}
export function enrichDepthPage(page,entry){
 let content=page.content;
 for(const [id,html] of [['examples',wordSection(entry)],['sentences',sentenceSection(entry)]]){const pattern=new RegExp('<section class="hf-char-section" id="'+id+'">[\\s\\S]*?</section>','g');if((content.match(pattern)||[]).length!==1)throw Error('Depth insertion point changed: '+page.path+' '+id);content=content.replace(pattern,()=>html);}
 if(!content.includes('<!--hf-char-expanded-->'))throw Error('Depth notes insertion point changed '+page.path);
 const notes=presentedNotes(entry);
 content=content.replace('<!--hf-char-expanded-->',()=>notes.html);
 return applyDepthPresentation({...page,content},entry,notes.visual);
}
