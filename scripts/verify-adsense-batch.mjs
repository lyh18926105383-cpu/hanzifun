import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {parse} from 'parse5';
import {nodes,attr,validateBuild} from './validate-seo-quality.mjs';
import {editorialContent,articlePath,articleHash,publicArticle} from '../site/editorial-workflow.mjs';
import {adsTxt} from '../site/adsense.mjs';

const root=process.env.HF_ADSENSE_LOCAL||'/private/tmp/hanzifun-adsense-local';
const production=process.env.HF_ADSENSE_PRODUCTION||'/private/tmp/hanzifun-adsense-production';
const baseline=process.env.HF_ADSENSE_BASELINE||'/private/tmp/hanzifun-adsense-before';
const output=process.env.HF_ADSENSE_EVIDENCE||'docs/hanzifun-rebuild/evidence/adsense-batch1-2026-11-23';
const draftSlugs=['shuo-jiang-tan-chinese','lai-qu-chinese-direction'];
const existing=['/kids/','/dictionary/说/','/dictionary/先/','/dictionary/来/'];
const routes=[...existing,...draftSlugs.map(s=>'/blog/'+s+'/')];
const file=(dir,route)=>path.join(dir,route,'index.html');
const read=(dir,route)=>fs.readFileSync(file(dir,route),'utf8');
function prose(node){
 if(['script','style','nav','button','noscript'].includes(node.tagName)||attr(node,'lang')==='zh-Latn-pinyin')return '';
 return node.nodeName==='#text'?node.value:(node.childNodes||[]).map(prose).join(' ');
}
const words=html=>{
 const document=parse(html),main=nodes(document).find(n=>n.tagName==='main')||document;
 return (prose(main).match(/\b[A-Za-z]+(?:['’-][A-Za-z]+)*\b/g)||[]).length;
};
const hash=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const report={date:new Date().toISOString(),scope:'Local/static verification; no deployment or human language approval',wordMetric:'English word tokens in static main, excluding nav/button/script/style/noscript and pinyin-marked elements; includes closed answer/reference text',pages:[],checks:[],pendingHumanReview:[]};
for(const route of routes){
 const html=read(root,route),tree=nodes(parse(html)),main=tree.find(n=>n.tagName==='main');
 const count=words(html);assert.ok(count>=800&&count<=1500,route+': '+count+' English words');
 assert.equal(tree.filter(n=>n.tagName==='h1').length,1,route);
 assert.ok(nodes(main).filter(n=>n.tagName==='h2').length>=4,route);
 assert.doesNotMatch(html,/\{\{audio:/);assert.match(html,/noindex,follow/);
 for(const a of nodes(main).filter(n=>n.tagName==='a')){
  const href=attr(a,'href');if(!href?.startsWith('/')||href.startsWith('//'))continue;
  const target=new URL(href,'https://hanzifun.online').pathname;
  assert.ok(fs.existsSync(path.join(root,decodeURIComponent(target),target.endsWith('/')?'index.html':'')),route+' broken internal link '+href);
 }
 const practice=tree.filter(n=>attr(n,'id')==='usage-guide');
 if(practice.length){assert.equal(nodes(practice[0]).filter(n=>attr(n,'data-pronunciation')!==undefined).length,4);assert.ok(!tree.filter(n=>n.tagName==='details').some(n=>nodes(n).includes(practice[0])),'New prose must be expanded on load');}
 report.pages.push({route,englishWords:count,sha256:hash(file(root,route)),h2:tree.filter(n=>n.tagName==='h2').length});
}
for(const route of existing)assert.equal(read(production,route),read(baseline,route),'Unaccepted revision leaked into production '+route);
const sitemap=fs.readFileSync(path.join(production,'sitemap.xml'),'utf8');
assert.equal(sitemap,fs.readFileSync(path.join(baseline,'sitemap.xml'),'utf8'));
for(const slug of draftSlugs){
 const article=editorialContent.articles.find(a=>a.slug===slug);assert.ok(article);assert.equal(article.status,'draft');assert.equal(article.review.acceptance,'pending');assert.equal(publicArticle(article),false);assert.equal(article.published,null);
 const route=articlePath(article),html=read(production,route);assert.match(html,/noindex,follow/);assert.ok(!html.includes(article.sections[0].heading));assert.ok(!sitemap.includes(route));
 for(const route of ['/','/blog/'])assert.ok(!read(production,route).includes('/blog/'+slug+'/'));
 for(const route of ['/','/blog/'])assert.ok(read(root,route).includes('/blog/'+slug+'/'));
 assert.ok(!fs.readFileSync(path.join(production,'blog/feed.xml'),'utf8').includes('/blog/'+slug+'/'));
 assert.ok(!fs.readFileSync(path.join(production,'site-assets/site-data.hf03-v1.js'),'utf8').includes(slug));
 report.pendingHumanReview.push({route,contentSha256:articleHash(article)});
}
for(const dir of [root,production]){const result=validateBuild(dir);assert.deepEqual(result.errors,[]);report.checks.push({build:dir,englishPages:result.pages,corePages:result.corePages,sitemap:result.sitemap.length,seoErrors:result.errors});assert.ok(!fs.existsSync(path.join(dir,'ads.txt')));}
assert.equal(adsTxt(),null);
const inventory=[];
for(const entry of fs.readdirSync(path.join(baseline,'dictionary'),{withFileTypes:true}).filter(e=>e.isDirectory()&&/^\p{Script=Han}$/u.test(e.name))){const route='/dictionary/'+entry.name+'/';inventory.push({route,englishWords:words(read(baseline,route))});}
inventory.sort((a,b)=>a.englishWords-b.englishWords);
report.dictionaryInventory={count:inventory.length,min:inventory[0].englishWords,median:inventory[Math.floor(inventory.length/2)].englishWords,max:inventory.at(-1).englishWords,below250:inventory.filter(r=>r.englishWords<250).length,below800:inventory.filter(r=>r.englishWords<800).length};
const differences=[];for(const name of fs.readdirSync(baseline,{recursive:true}).filter(n=>fs.statSync(path.join(baseline,n)).isFile())){assert.ok(fs.existsSync(path.join(production,name)),'Missing production file '+name);if(hash(path.join(baseline,name))!==hash(path.join(production,name)))differences.push(name);}
report.productionDifferences=differences;
report.checks.push('Six full local pages, real internal links, four visible examples per character, production prose/discovery exclusion, unchanged production Sitemap, empty publisher ID produces no ads.txt');
fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,'dictionary-inventory.json'),JSON.stringify(inventory,null,2)+'\n');fs.writeFileSync(path.join(output,'static.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
