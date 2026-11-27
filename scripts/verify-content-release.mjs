import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {parse} from 'parse5';
import {nodes,attr,textContent} from './validate-seo-quality.mjs';
import {editorialContent} from '../site/editorial-workflow.mjs';
const origin=process.env.HF_VERIFY_ORIGIN||'http://127.0.0.1:8766',build=process.env.HF_VERIFY_BUILD||'/private/tmp/hanzifun-release-candidate',out=process.env.HF_VERIFY_OUTPUT;
const glyphs=[...'爱好人水火木山月日学说先来力安家女茶友大书钱天'],articles=editorialContent.articles.filter(a=>a.layout==='tool-guide');
const routes=[...glyphs.map(g=>'/dictionary/'+g+'/'),...articles.map(a=>'/blog/'+a.slug+'/')];
const report={date:new Date().toISOString(),origin,pages:[],assets:[],errors:[]},assets=new Set();
const local=route=>path.join(build,decodeURIComponent(route),route.endsWith('/')?'index.html':'');
async function exact(route){const response=await fetch(new URL(route,origin),{signal:AbortSignal.timeout(30000)}),bytes=Buffer.from(await response.arrayBuffer());assert.equal(response.status,200,route);const expected=fs.readFileSync(local(route));assert.ok(bytes.equals(expected),route+' differs from frozen candidate');return bytes;}
let cursor=0;await Promise.all(Array.from({length:6},async()=>{while(cursor<routes.length){const route=routes[cursor++];try{const bytes=await exact(route),html=bytes.toString(),all=nodes(parse(html)),h1=all.filter(n=>n.tagName==='h1'),title=all.find(n=>n.tagName==='title');assert.equal(h1.length,1);assert.equal(attr(all.find(n=>n.tagName==='meta'&&attr(n,'name')==='robots'),'content'),'index,follow');assert.equal(attr(all.find(n=>n.tagName==='link'&&attr(n,'rel')==='canonical'),'href'),new URL(route,'https://hanzifun.online').href);
 if(route.startsWith('/dictionary/')){assert.equal(textContent(h1[0]),textContent(title));assert.equal(all.filter(n=>attr(n,'class')==='hf-depth-memory').length,1);for(const id of ['examples','sentences'])assert.equal(nodes(all.find(n=>attr(n,'id')===id)).filter(n=>n.tagName==='article').length,4);}
 else{assert.equal(all.filter(n=>attr(n,'data-article-cta')).length,3);assert.match(html,/"datePublished":"2026-11-27"/);assert.ok(!html.includes('Draft for review'));}
 for(const n of all){const src=attr(n,'src')||((attr(n,'rel')==='stylesheet')?attr(n,'href'):null);if(src?.startsWith('/site-assets/'))assets.add(src);}
 report.pages.push({route,status:200,sha256:createHash('sha256').update(bytes).digest('hex')});}catch(e){report.errors.push({route,error:e.message});}}}));
 const pending=[...assets];cursor=0;await Promise.all(Array.from({length:6},async()=>{while(cursor<pending.length){const route=pending[cursor++];try{await exact(route);report.assets.push(route);}catch(e){report.errors.push({route,error:e.message});}}}));
 for(const route of ['/sitemap.xml','/blog/feed.xml','/blog/','/']){const html=(await exact(route)).toString();if(route!=='/')for(const a of articles)assert.ok(html.includes('/blog/'+a.slug+'/'),route+' missing published guide');else assert.ok(articles.some(a=>html.includes('/blog/'+a.slug+'/')),'Home missing new guide recommendations');for(const slug of ['shuo-jiang-tan-chinese','lai-qu-chinese-direction'])assert.ok(!html.includes('/blog/'+slug+'/'));}
 report.status=report.errors.length?'FAIL':'PASS';if(out)fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,pages:report.pages.length,assets:report.assets.length,errors:report.errors}));assert.deepEqual(report.errors,[]);
