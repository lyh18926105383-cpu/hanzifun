import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {parse} from 'parse5';
import {nodes,attr,validateBuild} from './validate-seo-quality.mjs';
import {loadDepthEntries,validateDepthEntry} from '../site/character-depth.mjs';

const local=process.env.HF_DEPTH_LOCAL||'/private/tmp/hanzifun-depth-preview';
const production=process.env.HF_DEPTH_PRODUCTION||'/private/tmp/hanzifun-depth-production';
const output='docs/hanzifun-rebuild/evidence/character-depth-2026-11-26';
const read=(root,route)=>fs.readFileSync(path.join(root,route,'index.html'),'utf8');
const hash=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
function prose(n){if(['script','style','nav','button','noscript'].includes(n.tagName)||attr(n,'lang')==='zh-Latn-pinyin')return '';return n.nodeName==='#text'?n.value:(n.childNodes||[]).map(prose).join(' ');}
const report={date:new Date().toISOString(),scope:'23 local/staging teaching drafts; not published or human-approved',pages:[],checks:[]};
const entries=loadDepthEntries();assert.equal(entries.size,23);
for(const [glyph,entry] of entries){
 const route='/dictionary/'+glyph+'/',html=read(local,route),tree=nodes(parse(html)),main=tree.find(n=>n.tagName==='main');
 const englishWords=(prose(main).match(/\b[A-Za-z]+(?:['’-][A-Za-z]+)*\b/g)||[]).length;assert.ok(englishWords>=800&&englishWords<=1500,glyph+': '+englishWords);
 assert.equal(tree.filter(n=>n.tagName==='h1').length,1);assert.match(html,/noindex,follow/);
 for(const id of ['examples','sentences']){const section=tree.find(n=>attr(n,'id')===id);assert.equal(nodes(section).filter(n=>n.tagName==='article').length,4,glyph+' '+id);assert.equal(nodes(section).filter(n=>attr(n,'data-pronunciation')!==undefined).length,4);}
 assert.equal(tree.filter(n=>attr(n,'id')==='usage-guide').length,1);assert.equal(tree.filter(n=>attr(n,'data-depth-comparison')!==undefined).length,1);
 const live=parse(read(production,route)),head=n=>nodes(n).find(x=>x.tagName==='head');
 for(const tag of ['title','meta','link']){const stable=tree=>nodes(head(tree)).filter(n=>n.tagName===tag&&!(tag==='meta'&&attr(n,'name')==='robots')).map(n=>JSON.stringify(n.attrs)+':'+prose(n));assert.deepEqual(stable(parse(html)),stable(live),glyph+' SEO head changed');}
 for(const a of nodes(main).filter(n=>n.tagName==='a')){const href=attr(a,'href');if(!href?.startsWith('/')||href.startsWith('//'))continue;const target=new URL(href,'http://localhost').pathname;assert.ok(fs.existsSync(path.join(local,decodeURIComponent(target),target.endsWith('/')?'index.html':'')),glyph+' broken link '+href);}
 for(const img of tree.filter(n=>n.tagName==='img')){const src=attr(img,'src');if(src?.startsWith('/'))assert.ok(fs.existsSync(path.join(local,src)),glyph+' missing image '+src);}
 assert.ok(!read(production,route).includes(entry.sections[0].paragraphs[0]),glyph+' draft leaked to production');
 report.pages.push({glyph,route,englishWords,sourceEnglishWords:validateDepthEntry(entry).englishWords,words:4,sentences:4,visuals:entry.comparison.glyphs.length,sha256:hash(path.join(local,route,'index.html'))});
}
for(const dir of [local,production]){const r=validateBuild(dir);assert.deepEqual(r.errors,[]);report.checks.push({build:dir,pages:r.pages,corePages:r.corePages,sitemap:r.sitemap.length,seoErrors:r.errors});}
const baseline=JSON.parse(fs.readFileSync('/private/tmp/hf-depth-production-before-final.json','utf8'));
const actual=fs.readdirSync(production,{recursive:true}).filter(f=>fs.statSync(path.join(production,f)).isFile());assert.equal(actual.length,Object.keys(baseline).length);
for(const file of actual)assert.equal(hash(path.join(production,file)),baseline[file],'Production drift: '+file);
report.production={files:actual.length,changedFromBatchStart:0,sitemap:412};report.checks.push('All 23 production pages and all other production files unchanged from the start of this batch; no new URLs, ad code or approval decisions');
fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,'static.json'),JSON.stringify(report,null,2)+'\n');
// This review-only HTML is added after build validation, never to the production output or Sitemap.
const cards=report.pages.map(p=>`<tr><td><a href="${p.route}">${p.glyph}</a></td><td>${p.englishWords}</td><td>${p.words}</td><td>${p.sentences}</td><td>${p.visuals}</td></tr>`).join('');
const review=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>汉字饭：23页本地审阅目录</title><style>body{font:17px/1.7 system-ui,sans-serif;max-width:900px;margin:auto;padding:28px;color:#173c35;background:#f6f0e5}h1{line-height:1.3}a{color:#a13425}table{border-collapse:collapse;width:100%;background:#fffaf2}th,td{padding:10px 14px;border-bottom:1px solid #ded6c9;text-align:left}td:first-child{font-size:25px}caption{text-align:left;padding:12px 0}p{max-width:70ch}</style></head><body><main><h1>23 个单字页：本地审阅</h1><p>每页已整理四个不同组词、四个不同例句、拼音、英文与用法说明，附现有字形SVG对比及自测。以下链接是完整本地页面，尚未上线。</p><p>前13页由Codex编写；后10页由Cursor编写并由Codex校准集成。请重点审阅语言、例句自然度、难度与图文布局。例句语音使用设备普通话语音，不代表新真人录音或听审。</p><table><caption>2026-11-26 · 英文词数按静态正文计，排除导航、按钮和拼音，含折叠参考与答案</caption><thead><tr><th scope="col">字／页面</th><th scope="col">英文词</th><th scope="col">组词</th><th scope="col">例句</th><th scope="col">对比图</th></tr></thead><tbody>${cards}</tbody></table><p><a href="/kids/">上一批 Kids 指南</a> · <a href="/blog/">上一批两篇专题草稿</a> · <a href="/privacy/">隐私政策修订</a></p><p>本页仅供本地审阅，不进入生产构建或 Sitemap。你审阅确认后再制定这批内容的发布步骤。</p></main></body></html>`;
fs.writeFileSync(path.join(local,'review-character-depth.html'),review);
console.log(JSON.stringify({pages:report.pages,production:report.production,review:'/review-character-depth.html'},null,2));
