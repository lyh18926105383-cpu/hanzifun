import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {parse} from 'parse5';
import {nodes,attr,validateBuild} from './validate-seo-quality.mjs';
import {loadDepthEntries} from '../site/character-depth.mjs';
import {loadMemoryVisuals} from '../site/character-memory.mjs';
import {findCharacter,findReading} from '../site/hsk-data.mjs';
import {characterReviewState} from '../site/publication-review.mjs';
const local=process.env.HF_VISUAL_LOCAL||'/private/tmp/hanzifun-depth-preview';
const production=process.env.HF_VISUAL_PRODUCTION||'/private/tmp/hanzifun-character-visual-production';
const evidence='docs/hanzifun-rebuild/evidence/character-visual-2026-11-26';
const baseline=JSON.parse(fs.readFileSync('docs/hanzifun-rebuild/collaboration/character-visual-2026-11-26/BASELINE.json'));
const sha=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const text=n=>n?.nodeName==='#text'?n.value:(n?.childNodes||[]).map(text).join('');
const normalized=n=>text(n).replace(/\s+/g,' ').trim();
const visuals=loadMemoryVisuals(),report={date:new Date().toISOString(),pages:[],preservation:[]};
for(const [glyph,entry] of loadDepthEntries()){
 const file='dictionary/'+glyph+'/index.html',html=fs.readFileSync(path.join(local,file),'utf8'),tree=nodes(parse(html));
 const h1s=tree.filter(n=>n.tagName==='h1'),h1=h1s[0],title=tree.find(n=>n.tagName==='title');
 const teaching=characterReviewState(findCharacter(glyph).characterId).teaching,pinyin=findReading(teaching.readingId).pinyin.marked;
 assert.equal(h1s.length,1);assert.equal(normalized(title),`${glyph} (${pinyin}): ${teaching.meaning}`);assert.equal(normalized(title),normalized(h1));assert.ok(!attr(h1,'class')?.includes('sr-only'));
 const mnemonic=tree.find(n=>attr(n,'class')?.split(' ').includes('hf-char-mnemonic'));
 const siblings=mnemonic.parentNode.childNodes.filter(n=>n.tagName),figure=siblings[siblings.indexOf(mnemonic)+1];
 assert.equal(figure.tagName,'figure');assert.ok(attr(figure,'class')?.includes('hf-depth-memory'));
 const image=nodes(figure).find(n=>n.tagName==='img'),visual=visuals.get(glyph);
 for(const name of ['src','srcset','alt'])assert.equal(attr(image,name),visual[name]);
 for(const name of ['width','height'])assert.equal(attr(image,name),String(visual[name]));
 assert.equal(attr(image,'loading'),'lazy');assert.equal(attr(image,'decoding'),'async');assert.equal(attr(image,'sizes'),'(max-width: 760px) 92vw, 560px');
 const guide=tree.find(n=>attr(n,'id')==='usage-guide'),copy=normalized(guide).replace(/\s+/g,'');
 for(const section of entry.sections){assert.ok(copy.includes(section.heading.replace(/\s+/g,'')),glyph+' heading lost');for(const p of section.paragraphs)assert.ok(copy.includes(p.replace(/\s+/g,'')),glyph+' prose lost');}
 assert.ok(copy.includes(entry.comparison.explanation.replace(/\s+/g,'')));assert.ok(copy.includes(entry.quiz.answer.replace(/\s+/g,'')));
 for(const id of ['examples','sentences']){const section=tree.find(n=>attr(n,'id')===id);assert.equal(nodes(section).filter(n=>n.tagName==='article').length,4);assert.equal(nodes(section).filter(n=>attr(n,'data-pronunciation')!==undefined).length,4);}
 const compared=tree.filter(n=>attr(n,'data-depth-comparison')!==undefined);assert.equal(compared.length,1);assert.equal(nodes(compared[0]).filter(n=>n.tagName==='img').length,2);
 assert.ok(!fs.readFileSync(path.join(production,file),'utf8').includes('hf-depth-visual'),'Unaccepted visual layout in production');
 const old='/private/tmp/hanzifun-depth-production/'+file;assert.equal(sha(path.join(production,file)),sha(old),'Production dictionary changed '+glyph);
 report.pages.push({glyph,title:normalized(title),memoryImage:visual.src,words:4,sentences:4,prosePreserved:true});
}
const oldLocal=JSON.parse(fs.readFileSync('/private/tmp/hf-character-visual-before.json'));
const changed=new Set(report.pages.map(p=>'dictionary/'+p.glyph+'/index.html'));let preserved=0;
for(const [file,hash] of Object.entries(oldLocal)){if(changed.has(file))continue;assert.equal(sha(path.join(local,file)),hash,'Unrelated dictionary drift: '+file);preserved++;}
report.preservation.push({unrelatedDictionaryFilesPreserved:preserved});
for(const file of ['site/character-flow.mjs','site/adsense-revision.mjs','site/release.json','data/editorial/review-decisions.json','content/character-depth/codex.json','content/character-depth/cursor.json'])assert.equal(sha(file),baseline.inputs[file],'Source preservation: '+file);
const seoChecks=[];
for(const dir of [local,production]){const r=validateBuild(dir);seoChecks.push({build:dir,pages:r.pages,sitemap:r.sitemap.length,errors:r.errors});report.preservation.push({build:dir,pages:r.pages,sitemap:r.sitemap.length,errors:r.errors});}
function htmlFiles(root,found=[]){for(const name of fs.readdirSync(root)){const full=path.join(root,name);if(fs.statSync(full).isDirectory())htmlFiles(full,found);else if(name.endsWith('.html'))found.push(full);}return found;}
for(const file of htmlFiles(production))assert.ok(!fs.readFileSync(file,'utf8').includes('/site-assets/character-memory/'),'Production page references memory art: '+path.relative(production,file));
for(const file of htmlFiles(local)){const rel=path.relative(local,file),hit=fs.readFileSync(file,'utf8').includes('/site-assets/character-memory/');if(changed.has(rel))assert.ok(hit,'Depth page missing memory art: '+rel);else assert.ok(!hit,'Unapproved page references memory art: '+rel);}
for(const glyph of report.pages.map(page=>page.glyph)){const id=findCharacter(glyph).characterId.slice(5);for(const name of [id+'.webp',id+'-480.webp'])for(const root of [local,production])assert.ok(fs.existsSync(path.join(root,'site-assets/character-memory',name)),'Missing memory file '+name);}
report.preservation.push({productionMemoryReferences:0,memoryFiles:46});
report.seo=seoChecks;
fs.mkdirSync(evidence,{recursive:true});fs.writeFileSync(path.join(evidence,'static.json'),JSON.stringify(report,null,2)+'\n');
const cards=report.pages.map(page=>`<tr><td><a href="/dictionary/${page.glyph}/">${page.glyph}</a></td><td>${page.title}</td><td>${page.words}</td><td>${page.sentences}</td></tr>`).join('');
const review=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>汉字饭：23页本地审阅目录</title><style>body{font:17px/1.7 system-ui,sans-serif;max-width:900px;margin:auto;padding:28px;color:#173c35;background:#f6f0e5}h1{line-height:1.3}a{color:#a13425}table{border-collapse:collapse;width:100%;background:#fffaf2}th,td{padding:10px 14px;border-bottom:1px solid #ded6c9;text-align:left}td:first-child{font-size:25px}caption{text-align:left;padding:12px 0}p{max-width:70ch}</style></head><body><main><h1>23 个单字页：本地审阅</h1><p>每页保留四个不同组词、四个不同例句、拼音、英文与用法说明，并在记忆故事后加入记忆插图。页面标题与可见标题相同。以下链接是完整本地页面，尚未上线。</p><p>前13页由Codex编写；后10页由Cursor编写并由Codex校准集成。请重点审阅语言、例句自然度、难度与图文布局。例句语音使用设备普通话语音，不代表新真人录音或听审。</p><table><caption>2026-11-26 · 标题为字、教学拼音和已接受词义</caption><thead><tr><th scope="col">字／页面</th><th scope="col">标题</th><th scope="col">组词</th><th scope="col">例句</th></tr></thead><tbody>${cards}</tbody></table><p><a href="/kids/">上一批 Kids 指南</a> · <a href="/blog/">上一批两篇专题草稿</a> · <a href="/privacy/">隐私政策修订</a></p><p>本页仅供本地审阅，不进入生产构建或 Sitemap。你审阅确认后再制定这批内容的发布步骤。</p></main></body></html>`;
fs.writeFileSync(path.join(local,'review-character-depth.html'),review);
for(const check of seoChecks)assert.deepEqual(check.errors,[],'SEO quality gate failed for '+check.build+':\n'+check.errors.join('\n'));
console.log(JSON.stringify({pages:report.pages.length,preservation:report.preservation,review:'/review-character-depth.html'},null,2));
