import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parseFragment} from 'parse5';
import {editorialContent,articlePage,articleHash,validateEditorial,articleCards,publicArticle} from '../site/editorial-workflow.mjs';
import {toolGuideRegistry,toolGuideInputs,toolGuideReadTime,toolGuideConfig} from '../site/tool-guide-articles.mjs';
import {publishedCatalog,queryZodiac,queryNames,TOOL_PATHS} from '../site/pages/cultural-tools.mjs';
import {blogPosts,blogFeed} from '../site/pages/blog.mjs';
import {structuredData,articleSocialMetadata} from '../site/seo.mjs';
const published=editorialContent.articles.filter(a=>a.layout==='tool-guide');
const articles=published.map(a=>({...structuredClone(a),status:'draft',published:null,review:{acceptance:'pending',reviewer:null,date:null,contentSha256:null,evidence:null}}));
const all=n=>[n,...(n.childNodes||[]).flatMap(all)];
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;

test('tool-guide exception is restricted to four drafts and preserves conventional article requirements',()=>{
 assert.equal(articles.length,4);assert.equal(validateEditorial().approved,8);
 assert.deepEqual(articles.map(a=>a.slug),Object.keys(toolGuideRegistry));
 for(const a of articles){assert.equal(a.status,'draft');assert.equal(a.published,null);assert.equal(a.review.acceptance,'pending');}
 for(const change of [c=>c.articles[0].deck=null,c=>c.articles[0].characterIds=[],c=>c.articles[0].sections=[],c=>c.articles.find(a=>a.layout==='tool-guide').slug='unregistered-guide',c=>c.articles.find(a=>a.layout==='tool-guide').review.acceptance='pending']){const c=structuredClone(editorialContent);change(c);assert.throws(()=>validateEditorial(c));}
 assert.throws(()=>toolGuideConfig('unregistered-guide'));
});

test('tool guides bind prose, diagrams, PNGs, renderer, stylesheet and actual result output to approval hashes',()=>{
 for(const a of articles){const input=toolGuideInputs(a.slug);assert.ok(toolGuideReadTime(a.slug).words>=1000);assert.equal(Object.keys(input.assets).length,2);assert.match(input.rendererSha256,/^[a-f0-9]{64}$/);assert.ok(input.preview.includes('data-article-cta="preview"'));const changed={...a,lead:a.lead+' Changed.'};assert.notEqual(articleHash(a),articleHash(changed));
 for(const [file,hash] of Object.entries(input.assets)){assert.match(hash,/^[a-f0-9]{64}$/);if(file.endsWith('.png'))assert.equal(fs.readFileSync(new URL('../public/site-assets/blog/tool-guides/'+file,import.meta.url)).subarray(1,4).toString(),'PNG');}
 }
});

test('real demos and calendar boundaries agree with the existing tools without invented name conversion',()=>{
 const catalog=publishedCatalog();
 for(const [date,label,element,animal] of [['2027-02-05','丙午','火','马'],['2027-02-06','丁未','火','羊'],['2028-01-25','丁未','火','羊'],['2028-01-26','戊申','土','猴']]){const r=queryZodiac(date,catalog);assert.deepEqual([r.lunarYearLabel,r.element,r.animal],[label,element,animal]);}
 assert.equal(queryZodiac('1999-01-01',catalog).status,'unsupported');assert.equal(queryZodiac('2034-02-19',catalog).status,'unsupported');assert.equal(queryZodiac('2034-02-18',catalog).status,'ok');
 const names=queryNames({style:'calm',surname:'林',displayName:'Alex'},catalog);assert.deepEqual(names.candidates.map(c=>c.glyphs.join('')),['林安','林休']);assert.equal(names.displayName.transliterated,false);
});

test('four local guides have a single headline, working targets, actual tool CTA and truthful draft metadata',()=>{
 for(const a of articles){const page=articlePage(a,{environment:'local'}),nodes=all(parseFragment(page.content)),ids=nodes.map(n=>attr(n,'id')).filter(Boolean);assert.equal(new Set(ids).size,ids.length);assert.equal(nodes.filter(n=>n.tagName==='h1').length,1);assert.ok(!page.content.includes('{{tool-preview}}'));assert.equal(nodes.filter(n=>n.tagName==='button').length,0);
 const c=toolGuideConfig(a.slug);assert.equal(nodes.filter(n=>attr(n,'data-article-cta')).length,3);for(const n of nodes.filter(n=>attr(n,'data-article-cta')))assert.equal(attr(n,'href'),TOOL_PATHS[c.tool]);
 for(const n of nodes.filter(n=>n.tagName==='a')){const href=attr(n,'href');if(href?.startsWith('#'))assert.ok(ids.includes(href.slice(1)));if(href?.startsWith('/dictionary/')){const glyph=decodeURIComponent(href.split('/')[2]);assert.ok(catalogHas(glyph));const label=(n.childNodes||[]).filter(x=>x.nodeName==='#text').map(x=>x.value).join('').trim();if(/^\p{Script=Han}$/u.test(label))assert.equal(label,glyph);}}
 assert.doesNotMatch(page.content,/\/dictionary\/(?:马|羊|金|土)\//);
 const ld=JSON.parse(structuredData(page,'https://hanzifun.online'+page.path,'https://hanzifun.online').match(/<script[^>]*>([\s\S]*)<\/script>/)[1]);const post=ld['@graph'].find(x=>x['@type']==='BlogPosting');assert.equal(post.headline,a.h1);assert.equal(post.datePublished,undefined);assert.equal(post.dateModified,a.modified);assert.match(articleSocialMetadata(page,'https://hanzifun.online'+page.path,'https://hanzifun.online'),/image:type" content="image\/png/);
 }
});
const catalogHas=glyph=>publishedCatalog().byGlyph.has(glyph);

test('only explicitly approved tool guides enter production; draft copies remain gated',()=>{
 for(const a of published){const route='/blog/'+a.slug+'/';assert.ok(publicArticle(a));assert.ok(blogPosts([]).all.some(p=>p.path===route));assert.ok(blogFeed([],'https://hanzifun.online').includes(route));assert.match(articlePage(a).content,/id="tool-preview"/);assert.equal(a.published,'2026-11-27');}
 for(const a of articles){assert.doesNotMatch(articlePage(a).content,/data-article-cta|id="tool-preview"/);assert.ok(articlePage(a).content.includes('being prepared'));}
 for(const a of editorialContent.articles.filter(a=>['shuo-jiang-tan-chinese','lai-qu-chinese-direction'].includes(a.slug))){assert.equal(a.status,'draft');assert.ok(!blogPosts([]).all.some(p=>p.path==='/blog/'+a.slug+'/'));}
});
