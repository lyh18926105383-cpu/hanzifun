import test from 'node:test';
import assert from 'node:assert/strict';
import {parse} from 'parse5';
import {nodes,attr} from '../scripts/validate-seo-quality.mjs';
import {findCharacter,findReading} from '../site/hsk-data.mjs';
import {characterReviewState} from '../site/publication-review.mjs';
import {characterFlowPage} from '../site/character-flow.mjs';
import {loadDepthEntries,validateDepthEntry,depthAssignments} from '../site/character-depth.mjs';
import {applyDepthPresentation} from '../site/character-depth-layout.mjs';
import {memoryVisual} from '../site/character-memory.mjs';
import {enrichAdsenseRevision} from '../site/adsense-revision.mjs';

test('all 23 assigned local character lessons have four distinct complete word/sentence contexts',()=>{
 const entries=loadDepthEntries();assert.equal(entries.size,23);assert.deepEqual(new Set(entries.keys()),new Set(Object.values(depthAssignments).flat()));
 for(const [glyph,entry] of entries){
  assert.equal(validateDepthEntry(entry).words,4);
  const character=findCharacter(glyph),teaching=characterReviewState(character.characterId).teaching,pinyin=findReading(teaching.readingId).pinyin.marked;
  const expectedTitle=`${glyph} (${pinyin}): ${teaching.meaning}`,visual=memoryVisual(glyph);
  const original=characterFlowPage(character),local=enrichAdsenseRevision(original,{environment:'local'}),tree=nodes(parse(local.content));
  assert.equal(local.title,expectedTitle,glyph);assert.equal(local.documentTitle,expectedTitle,glyph);
  const h1s=tree.filter(n=>n.tagName==='h1');assert.equal(h1s.length,1,glyph);
  assert.equal(nodes(h1s[0]).filter(n=>n.nodeName==='#text').map(n=>n.value).join('').replace(/\s+/g,' ').trim(),expectedTitle,glyph);
  assert.ok(attr(h1s[0],'class')?.split(' ').includes('hf-depth-page-title'),glyph);assert.ok(!attr(h1s[0],'class')?.includes('sr-only'),glyph);
  const mnemonic=tree.find(n=>attr(n,'class')?.split(' ').includes('hf-char-mnemonic'));
  const siblings=mnemonic.parentNode.childNodes.filter(n=>n.tagName),figure=siblings[siblings.indexOf(mnemonic)+1];
  assert.equal(figure.tagName,'figure',glyph);assert.ok(attr(figure,'class')?.includes('hf-depth-memory'),glyph);
  const image=nodes(figure).find(n=>n.tagName==='img');
  assert.equal(attr(image,'src'),visual.src,glyph);assert.equal(attr(image,'srcset'),visual.srcset,glyph);
  assert.equal(attr(image,'sizes'),'(max-width: 760px) 92vw, 560px',glyph);assert.equal(attr(image,'alt'),visual.alt,glyph);
  const words=tree.find(n=>attr(n,'id')==='examples'),sentences=tree.find(n=>attr(n,'id')==='sentences'),guide=tree.find(n=>attr(n,'id')==='usage-guide');
  assert.equal(nodes(words).filter(n=>n.tagName==='article').length,4,glyph);
  assert.equal(nodes(sentences).filter(n=>n.tagName==='article').length,4,glyph);
  assert.equal(nodes(words).filter(n=>attr(n,'data-pronunciation')!==undefined).length,4);
  assert.equal(nodes(sentences).filter(n=>attr(n,'data-pronunciation')!==undefined).length,4);
  assert.ok(guide);assert.ok(!tree.filter(n=>n.tagName==='details').some(n=>nodes(n).includes(guide)));
  const compared=nodes(guide).filter(n=>attr(n,'data-depth-comparison')!==undefined);
  assert.equal(compared.length,1,glyph);assert.equal(nodes(compared[0]).filter(n=>n.tagName==='img').length,entry.comparison.glyphs.length,glyph);
  const visible=nodes(sentences).filter(n=>n.nodeName==='#text').map(n=>n.value).join(' ');for(const s of entry.sentences)assert.ok(visible.includes(s.note));
 }
});
test('production enriches exactly the 23 owner-approved pages while unrelated entries stay unchanged',()=>{
 for(const [glyph] of loadDepthEntries()){
  const original=characterFlowPage(findCharacter(glyph));const production=enrichAdsenseRevision(original,{environment:'production'});
  assert.ok(production.content.includes('hf-depth-visual'));assert.deepEqual(production,enrichAdsenseRevision(original,{environment:'local'}));
 }
 const unrelated=characterFlowPage(findCharacter('休'));assert.equal(enrichAdsenseRevision(unrelated,{environment:'production'}),unrelated);
});
test('presentation keeps the supplied page intact and rejects a missing mnemonic or a srcset that is not the 480w and full image',()=>{
 const entry=loadDepthEntries().get('好'),character=findCharacter('好'),hex=character.characterId.slice(5);
 const teaching=characterReviewState(character.characterId).teaching,pinyin=findReading(teaching.readingId).pinyin.marked;
 const original=characterFlowPage(character),snapshot=original.content;
 const visual={src:`/site-assets/character-memory/${hex}.webp`,srcset:`/site-assets/character-memory/${hex}-480.webp 480w, /site-assets/character-memory/${hex}.webp 1024w`,alt:'A mother holding her child safely, used only as a memory picture',width:1024,height:1024};
 const broken={...original,content:original.content.replace('hf-char-mnemonic','hf-char-missing-mnemonic')};
 assert.throws(()=>applyDepthPresentation(broken,entry,visual),/Mnemonic insertion point/);
 assert.throws(()=>applyDepthPresentation({...original,content:original.content+'<h1>Extra</h1>'},entry,visual),/Expected one H1/);
 assert.throws(()=>applyDepthPresentation(original,entry,{...visual,srcset:`/site-assets/character-memory/${hex}.webp 1024w`}),/srcset/);
 const next=applyDepthPresentation(original,entry,visual);
 assert.equal(original.content,snapshot);assert.equal(next.title,next.documentTitle);assert.equal(next.documentTitle,`好 (${pinyin}): ${teaching.meaning}`);
 assert.match(next.content,/<\/p><figure class="hf-depth-memory"><img [^>]*srcset="[^"]+ 480w, [^"]+ 1024w"/);
 assert.match(next.content,/sizes="\(max-width: 760px\) 92vw, 560px"/);assert.ok(!next.content.includes('hf-char-sr-only'));
});
test('duplicate words, missing translations, wrong readings, invented comparison pages and unsafe sources fail closed',()=>{
 const base=loadDepthEntries().get('好');
 for(const mutate of [e=>e.words[1]={...e.words[0]},e=>delete e.sentences[0].translation,e=>e.sentences[0].pinyin='hǎo',e=>e.readingNumeric='hao4',e=>e.comparison.glyphs=['心'],e=>e.sources[0].url='javascript:alert(1)',e=>e.sections[0].paragraphs[0]='<script>bad</script>']){
  const entry=structuredClone(base);mutate(entry);assert.throws(()=>validateDepthEntry(entry));
 }
});
test('dictionary-attested neutral syllables and ü aliases are accepted without admitting a different lexical tone',()=>{
 const entries=loadDepthEntries();assert.doesNotThrow(()=>validateDepthEntry(entries.get('友')));assert.doesNotThrow(()=>validateDepthEntry(entries.get('女')));
 const altered=structuredClone(entries.get('友'));altered.sentences[0].pinyin=altered.sentences[0].pinyin.replace('péngyou','péngyòu');assert.throws(()=>validateDepthEntry(altered),/Mixed teaching reading/);
});
